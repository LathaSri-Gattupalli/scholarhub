export const recommendScholarships = (
  student,
  scholarships
) => {

  const recommendations = [];

  for (const scholarship of scholarships) {

    let score = 0;

    const reasons = [];

    // Country
    if (
      scholarship.eligibility.countries.includes(
        student.country
      )
    ) {
      score += 20;
      reasons.push("Country matches");
    }

    // Course
    if (
      scholarship.eligibility.courses.includes(
        student.course
      )
    ) {
      score += 30;
      reasons.push("Course matches");
    }

    // Degree
    if (
      scholarship.eligibility.degreeLevels.includes(
        student.degreeLevel
      )
    ) {
      score += 20;
      reasons.push("Degree level matches");
    }

    // CGPA
    if (
      student.cgpa >=
      scholarship.eligibility.minCGPA
    ) {
      score += 30;
      reasons.push("CGPA requirement satisfied");
    }

    if (score > 0) {

      recommendations.push({

        scholarship,

        score,

        reasons,

      });

    }

  }

  recommendations.sort(
    (a, b) => b.score - a.score
  );

  return recommendations;

};