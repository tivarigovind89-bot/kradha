import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/security";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@kradhasecurity.in").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe@Strong2026";
  const adminName = process.env.ADMIN_NAME || "Abhishek Tiwari";

  const passwordHash = await hashPassword(adminPassword);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      fullName: adminName,
      passwordHash,
      role: "ADMIN",
      isPhoneVerified: true,
      isActive: true,
    },
    create: {
      role: "ADMIN",
      fullName: adminName,
      email: adminEmail,
      city: "Kanpur",
      companyName: "Kradha Security & Housekeeping Services",
      passwordHash,
      isPhoneVerified: true,
      isActive: true,
    },
  });

  console.log(`Seeded admin account: ${admin.email}`);

  const sampleCustomers = [
    {
      fullName: "Rajesh Verma",
      mobileNumber: "+919839011223",
      email: "rajesh.verma@kanpuralloys.example",
      city: "Kanpur",
      companyName: "Kanpur Precision Alloys Pvt. Ltd.",
    },
    {
      fullName: "Sunita Mishra",
      mobileNumber: "+919839044556",
      email: "sunita@swaroopheights.example",
      city: "Kanpur",
      companyName: "Swaroop Heights RWA",
    },
    {
      fullName: "Ankit Gupta",
      mobileNumber: "+919839077889",
      email: "ankit.gupta@civillinescorp.example",
      city: "Kanpur",
      companyName: "Civil Lines Corporate Plaza",
    },
    {
      fullName: "Pooja Singh",
      mobileNumber: "+919839099001",
      email: null,
      city: "Unnao",
      companyName: "Ganga Leather Exports",
    },
  ];

  const createdCustomers = [];
  for (const c of sampleCustomers) {
    const user = await prisma.user.upsert({
      where: { mobileNumber: c.mobileNumber },
      update: {},
      create: {
        role: "CUSTOMER",
        fullName: c.fullName,
        mobileNumber: c.mobileNumber,
        email: c.email,
        city: c.city,
        companyName: c.companyName,
        isPhoneVerified: true,
        isActive: true,
      },
    });
    createdCustomers.push(user);
  }

  const sampleEnquiries = [
    {
      referenceCode: "KRD-2026-0001",
      customer: createdCustomers[0],
      enquiryType: "SECURITY",
      companyName: "Kanpur Precision Alloys Pvt. Ltd.",
      requiredStaffCount: 12,
      address: "Plot B-14, Site-III, Panki Industrial Area, Kanpur, UP 208022",
      description:
        "Need 12 trained security guards across three 8-hour shifts (4 per shift) for main gate, material inward checking, and night perimeter patrolling.",
      customerRemark: "Urgent requirement starting next month. Preference for experienced industrial guards.",
      status: "IN_PROGRESS",
      remarks: [
        "Site visit scheduled for Tuesday at 11:00 AM with plant manager.",
        "Shared monthly quotation for 12 unarmed guards + 1 shift supervisor.",
      ],
    },
    {
      referenceCode: "KRD-2026-0002",
      customer: createdCustomers[1],
      enquiryType: "BOTH",
      companyName: "Swaroop Heights RWA",
      requiredStaffCount: 8,
      address: "7/112, Swaroop Nagar, Near Moti Jheel, Kanpur, UP 208002",
      description:
        "Looking for 5 residential security guards (24x7 roster) and 3 housekeeping staff for tower lobbies, staircases, lift areas, and basement parking.",
      customerRemark: "Police verification documents required prior to onboarding.",
      status: "CONTACTED",
      remarks: ["Spoke with Secretary Sunita Mishra; society committee reviewing proposal."],
    },
    {
      referenceCode: "KRD-2026-0003",
      customer: createdCustomers[2],
      enquiryType: "HOUSEKEEPING",
      companyName: "Civil Lines Corporate Plaza",
      requiredStaffCount: 6,
      address: "16/98, Civil Lines, Near Green Park Crossing, Kanpur, UP 208001",
      description:
        "Daily commercial office cleaning and washroom maintenance for a 4-floor corporate building. Morning shift 7:30 AM to 4:00 PM.",
      customerRemark: "Include 1 pantry attendant if possible.",
      status: "NEW",
      remarks: [],
    },
    {
      referenceCode: "KRD-2026-0004",
      customer: createdCustomers[3],
      enquiryType: "HOUSEKEEPING",
      companyName: "Ganga Leather Exports",
      requiredStaffCount: 10,
      address: "D-22, Industrial Area, Unnao Road, Near Jajmau Bridge, Kanpur, UP 208010",
      description:
        "Industrial housekeeping crew for packing hall, warehouse aisles, staff canteen, and administrative block.",
      customerRemark: "Staff should be comfortable working with PPE safety gear.",
      status: "COMPLETED",
      remarks: [
        "Contract signed for 12 months.",
        "10 housekeeping technicians deployed successfully on 1st of the month.",
      ],
    },
    {
      referenceCode: "KRD-2026-0005",
      customer: createdCustomers[0],
      enquiryType: "HOUSEKEEPING",
      companyName: "Kanpur Precision Alloys Pvt. Ltd.",
      requiredStaffCount: 4,
      address: "Plot B-14, Site-III, Panki Industrial Area, Kanpur, UP 208022",
      description:
        "Additional 4 housekeeping boys requested for the new administrative office annex and visitor lounge.",
      customerRemark: "Same billing cycle as main factory contract.",
      status: "NEW",
      remarks: [],
    },
    {
      referenceCode: "KRD-2026-0006",
      customer: createdCustomers[2],
      enquiryType: "SECURITY",
      companyName: "Civil Lines Corporate Plaza",
      requiredStaffCount: 3,
      address: "16/98, Civil Lines, Near Green Park Crossing, Kanpur, UP 208001",
      description:
        "Smart lobby security officers for daytime visitor reception and parking ramp coordination.",
      customerRemark: "Tailored blazer/tie uniform preferred.",
      status: "IN_PROGRESS",
      remarks: ["Shortlisted 4 reception-trained security officers for client interview."],
    },
  ];

  for (const item of sampleEnquiries) {
    const existing = await prisma.enquiry.findUnique({
      where: { referenceCode: item.referenceCode },
    });
    if (!existing) {
      const created = await prisma.enquiry.create({
        data: {
          referenceCode: item.referenceCode,
          customerId: item.customer.id,
          customerName: item.customer.fullName,
          mobileNumber: item.customer.mobileNumber!,
          enquiryType: item.enquiryType,
          companyName: item.companyName,
          requiredStaffCount: item.requiredStaffCount,
          address: item.address,
          description: item.description,
          customerRemark: item.customerRemark,
          status: item.status,
        },
      });
      for (const note of item.remarks) {
        await prisma.enquiryRemark.create({
          data: {
            enquiryId: created.id,
            adminId: admin.id,
            note,
          },
        });
      }
    }
  }

  const existingContacts = await prisma.contactMessage.count();
  if (existingContacts === 0) {
    await prisma.contactMessage.createMany({
      data: [
        {
          fullName: "Vikram Dixit",
          phone: "+919839123456",
          email: "vikram.dixit@example.com",
          subject: "Showroom Security in Kidwai Nagar",
          message:
            "We are opening a new electronics showroom near Kidwai Nagar main market next month and want to discuss 2 daytime guards.",
          status: "NEW",
        },
        {
          fullName: "Neha Srivastava",
          phone: "+919839654321",
          email: "neha.clinic@example.com",
          subject: "Clinic Cleaning Staff",
          message:
            "Looking for 2 morning housekeeping staff for our diagnostic clinic near Bada Chauraha.",
          status: "REVIEWED",
        },
      ],
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
