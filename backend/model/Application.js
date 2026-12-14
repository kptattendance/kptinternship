// backend/models/Application.js
import mongoose from "mongoose";

// Some details are asked only for an internship, others only for a project
function isProject() {
  return this.internhsipType === "Project";
}

function isInternship() {
  return this.internhsipType !== "Project";
}

const applicationSchema = new mongoose.Schema(
  {
    studentId: {
      type: String, // Clerk userId
      required: [true, "Student ID is required"],
      trim: true,
    },

    // Email of the student's login account (the one they applied from)
    studentEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
    },

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },

    regNumber: {
      type: String,
      required: [true, "Registration number is required"],
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: [true, "Phone number is required"],
      validate: {
        validator: function (v) {
          return /^[0-9]{10}$/.test(v); // only 10 digit phone numbers
        },
        message: (props) =>
          `${props.value} is not a valid 10-digit phone number!`,
      },
    },

    department: {
      type: String,
      enum: ["cs", "ec", "eee", "me", "po", "ch", "ce", "at"],
      required: [true, "Department is required"],
    },

    image: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },

    // Placement officer lets the student correct their application once
    editAllowed: {
      type: Boolean,
      default: false,
    },

    // Cloudinary public ID of the student image (needed to delete it later)
    imagePublicId: {
      type: String,
      default: "",
      trim: true,
    },

    subName: {
      type: String,
      required: [true, "Subject name is required"],
      trim: true,
    },

    internhsipType: {
      type: String,
      enum: ["Internship", "Project"],
      required: [true, "Internship or Project is required"],
    },

    // Only for a project done at the college
    projectTitle: {
      type: String,
      trim: true,
      default: "",
      required: [isProject, "Project title is required"],
    },

    // Company Info
    companyName: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
    },

    companyVillage: {
      type: String,
      required: [true, "Company village is required"],
      trim: true,
    },

    companyCity: {
      type: String,
      required: [true, "Company city is required"],
      trim: true,
    },

    companyTaluk: {
      type: String,
      required: [true, "Company taluk is required"],
      trim: true,
    },

    companyDistrict: {
      type: String,
      required: [true, "Company district is required"],
      trim: true,
    },

    companyState: {
      type: String,
      required: [true, "Company state is required"],
      trim: true,
    },

    // Optional for a college project (guide's phone)
    companyContact: {
      type: String,
      required: [isInternship, "Company contact number is required"],
    },

    companyEmail: {
      type: String,
      required: [true, "Company email is required"],
      lowercase: true,
      validate: {
        validator: function (v) {
          return /^\S+@\S+\.\S+$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email!`,
      },
    },

    contactPerson: {
      type: String,
      required: [true, "Contact person is required"],
      trim: true,
    },

    companyProfile: {
      type: String,
      required: [true, "Company profile is required"],
      trim: true,
    },

    // Internship Info
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },

    endDate: {
      type: Date,
      required: [true, "End date is required"],
      validate: {
        validator: function (v) {
          return v >= this.startDate;
        },
        message: () => `End date must be after start date`,
      },
    },

    workingHours: {
      type: String,
      required: [isInternship, "Working hours are required"],
    },

    duties: {
      type: String,
      required: [true, "Duties are required"],
    },

    tasks: {
      type: String,
      required: [true, "Tasks are required"],
    },

    expectedSkills: {
      type: String,
      required: [true, "Expected skills are required"],
    },

    expectedTools: {
      type: String,
      required: [true, "Expected tools are required"],
    },

    expectedChallenges: {
      type: String,
      required: [true, "Expected challenges are required"],
    },

    learningOutcomes: {
      type: String,
      required: [true, "Learning outcomes are required"],
    },

    jobOpportunity: {
      type: String,
      required: [isInternship, "Job opportunity info is required"],
    },

    // 💡 New Fields
    stipendAmount: {
      type: Number,
      default: 0,
      min: 0,
      comment: "Amount of stipend received during internship",
    },

    PlacedCompany: {
      type: String,
      default: "",
      comment: "Whether the student got placed in a company",
    },

    jobPackage: {
      type: String,
      default: "",
      trim: true,
      comment: "Details about the job offer or salary package",
    },

    // Placement details: the student can keep these up to date at any time
    placedLocation: {
      type: String,
      default: "",
      trim: true,
    },

    placementUpdatedAt: {
      type: Date,
      default: null,
    },

    dateOfApplication: {
      type: Date,
      default: Date.now,
      required: true,
    },

    // =========================================================
// Internship Image
// =========================================================
internshipImage: {
  submitted: {
    type: Boolean,
    default: false,
  },

  imageUrl: {
    type: String,
    default: "",
    trim: true,
  },

  publicId: {
    type: String,
    default: "",
    trim: true,
  },

  uploadedAt: {
    type: Date,
    default: null,
  },

  // Placement officer approval → photo is shown on the public home page
  approved: {
    type: Boolean,
    default: false,
  },

  approvedAt: {
    type: Date,
    default: null,
  },
},
    // =========================================================
    // Parent Consent / Undertaking Letter
    // =========================================================
    parentConsentLetter: {
      submitted: {
        type: Boolean,
        default: false,
      },

      imageUrl: {
        type: String,
        default: "",
        trim: true,
      },

      publicId: {
        type: String,
        default: "",
        trim: true,
      },

      uploadedAt: {
        type: Date,
        default: null,
      },
    },

    // Review pipeline
    cohortOwner: {
      status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
      },

      comment: {
        type: String,
        default: "",
      },
    },

    hod: {
      status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
      },

      comment: {
        type: String,
        default: "",
      },
    },

    placement: {
      status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
      },

      comment: {
        type: String,
        default: "",
      },
    },

    principal: {
      status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending",
      },

      comment: {
        type: String,
        default: "",
      },
    },

    // Marks
    marks: {
      cie1: {
        report: {
          type: Number,
          default: 0,
          min: 0,
          max: 50,
        },

        presentation: {
          type: Number,
          default: 0,
          min: 0,
          max: 30,
        },

        total: {
          type: Number,
          default: 0,
        },
      },

      cie2: {
        report: {
          type: Number,
          default: 0,
          min: 0,
          max: 50,
        },

        useCase: {
          type: Number,
          default: 0,
          min: 0,
          max: 30,
        },

        total: {
          type: Number,
          default: 0,
        },
      },

      cie3: {
        report: {
          type: Number,
          default: 0,
          min: 0,
          max: 50,
        },

        useCase: {
          type: Number,
          default: 0,
          min: 0,
          max: 30,
        },

        total: {
          type: Number,
          default: 0,
        },
      },
    },

    attendance: {
      month1: {
        type: Number,
        default: 0,
      },

      month2: {
        type: Number,
        default: 0,
      },

      month3: {
        type: Number,
        default: 0,
      },

      month4: {
        type: Number,
        default: 0,
      },

      month5: {
        type: Number,
        default: 0,
      },
    },
  },

  { timestamps: true }
);

// =========================================================
// Indexes for the lookups used on every page load
// =========================================================

applicationSchema.index({ studentId: 1 });
applicationSchema.index({ department: 1 });
applicationSchema.index({ companyEmail: 1 });
applicationSchema.index({ "internshipImage.approved": 1 });

// =========================================================
// Automatically calculate CIE totals
// =========================================================

applicationSchema.pre("save", function (next) {
  if (this.marks?.cie1) {
    this.marks.cie1.total =
      (this.marks.cie1.report || 0) +
      (this.marks.cie1.presentation || 0);
  }

  if (this.marks?.cie2) {
    this.marks.cie2.total =
      (this.marks.cie2.report || 0) +
      (this.marks.cie2.useCase || 0);
  }

  if (this.marks?.cie3) {
    this.marks.cie3.total =
      (this.marks.cie3.report || 0) +
      (this.marks.cie3.useCase || 0);
  }

  next();
});

const Application = mongoose.model(
  "Application",
  applicationSchema
);

export default Application;