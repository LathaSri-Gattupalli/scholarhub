import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getScholarshipById } from "../../services/scholarshipService";
import "./ScholarshipDetails.css";

const ScholarshipDetails = () => {

    const { id } = useParams();

    const [scholarship, setScholarship] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchScholarship = async () => {

            try{

                const data = await getScholarshipById(id);

                setScholarship(data.scholarship);

            }
            catch(err){

                console.log(err);

            }
            finally{

                setLoading(false);

            }

        };

        fetchScholarship();

    },[id]);

    if(loading){

        return <h2>Loading...</h2>;

    }

    if(!scholarship){

        return <h2>Scholarship not found.</h2>;

    }

    return(

        <div className="details-container">

            <h1>{scholarship.title}</h1>

            <h3>{scholarship.provider}</h3>

            <p>{scholarship.description}</p>

            <div className="details-grid">

                <div>

                    <h4>Country</h4>

                    <p>{scholarship.country}</p>

                </div>

                <div>

                    <h4>Course</h4>

                    <p>{scholarship.course}</p>

                </div>

                <div>

                    <h4>Degree</h4>

                    <p>{scholarship.degreeLevel}</p>

                </div>

                <div>

                    <h4>Amount</h4>

                    <p>₹{scholarship.scholarshipAmount}</p>

                </div>

                <div>

                    <h4>Deadline</h4>

                    <p>{new Date(
                        scholarship.deadline
                    ).toLocaleDateString()}</p>

                </div>

            </div>

            <div className="eligibility">

                <h3>Eligibility</h3>

                <p>{scholarship.eligibility}</p>

            </div>

            <a

                href={scholarship.applicationLink}

                target="_blank"

                rel="noreferrer"

                className="apply-btn"

            >

                Apply Now

            </a>

        </div>

    );

};

export default ScholarshipDetails;