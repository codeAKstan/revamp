"use client";

import { PDFDownloadLink, Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

// Define styles for PDF
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: "Helvetica",
    color: "#131b2e",
  },
  header: {
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  role: {
    fontSize: 12,
    color: "#0058be",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    marginBottom: 10,
  },
  contact: {
    fontSize: 10,
    color: "#424754",
    flexDirection: "row",
    gap: 10,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    textTransform: "uppercase",
    borderBottomWidth: 1,
    borderBottomColor: "#eaedff",
    paddingBottom: 4,
    marginBottom: 10,
    marginTop: 20,
  },
  summary: {
    fontSize: 11,
    lineHeight: 1.5,
    color: "#424754",
  },
  experienceItem: {
    marginBottom: 15,
  },
  expHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  expTitle: {
    fontSize: 11,
    fontWeight: "bold",
  },
  expDate: {
    fontSize: 10,
    color: "#424754",
  },
  expDescription: {
    fontSize: 10,
    lineHeight: 1.5,
    color: "#424754",
  },
  skills: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  skillItem: {
    fontSize: 10,
    backgroundColor: "#f2f3ff",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    color: "#424754",
  },
});

const MyDocument = ({ resume }: { resume: any }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{resume.fullName?.toUpperCase()}</Text>
        <Text style={styles.role}>{resume.targetRole}</Text>
        <Text style={styles.contact}>
          {resume.location} • {resume.email} • {resume.phone}
        </Text>
      </View>

      <View>
        <Text style={styles.sectionTitle}>Professional Summary</Text>
        <Text style={styles.summary}>{resume.summary}</Text>
      </View>

      <View>
        <Text style={styles.sectionTitle}>Experience</Text>
        {resume.experience?.map((exp: any, i: number) => (
          <View key={i} style={styles.experienceItem}>
            <View style={styles.expHeader}>
              <Text style={styles.expTitle}>{exp.jobTitle} @ {exp.companyName}</Text>
              <Text style={styles.expDate}>{exp.startDate} — {exp.isCurrent ? "PRESENT" : exp.endDate}</Text>
            </View>
            <Text style={styles.expDescription}>{exp.description}</Text>
          </View>
        ))}
      </View>

      <View>
        <Text style={styles.sectionTitle}>Skills</Text>
        <View style={styles.skills}>
          {resume.skills?.map((skill: any, i: number) => (
            <Text key={i} style={styles.skillItem}>{skill.name}</Text>
          ))}
        </View>
      </View>
    </Page>
  </Document>
);

export default function ResumePDF({ resume }: { resume: any }) {
  return (
    <PDFDownloadLink
      document={<MyDocument resume={resume} />}
      fileName={`${resume.fullName || 'resume'}.pdf`}
      className="flex items-center gap-2 px-6 py-2 bg-gradient-to-br from-primary to-primary-container text-on-primary font-semibold rounded-lg shadow-md hover:shadow-lg transition-all text-sm cursor-pointer"
    >
      {({ loading }) => (
        <>
          <span className="material-symbols-outlined text-[20px]">download</span>
          {loading ? "Preparing..." : "Download PDF"}
        </>
      )}
    </PDFDownloadLink>
  );
}
