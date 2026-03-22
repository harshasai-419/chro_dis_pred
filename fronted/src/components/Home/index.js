import axios from "axios"
import './index.css'
import {Component} from 'react'

import { PiPulseBold } from "react-icons/pi"
import { FiUploadCloud } from "react-icons/fi"

class Home extends Component {

   state = {
    ecgFile: null,
    previewUrl: "",
    loading: false,
    prediction: "",
    confidence: ""
}


    // 1️⃣ Handle ECG file selection
   handleFileChange = (event) => {
    const file = event.target.files[0]
        if (file) {
            this.setState({
                ecgFile: file,
                previewUrl: URL.createObjectURL(file)
            })
        }
    }


    // 2️⃣ Send image to backend
    handlePredict = async () => {
        const { ecgFile } = this.state

        if (!ecgFile) {
            alert("Please upload an ECG image")
            return
        }

        const formData = new FormData()
        formData.append("image", ecgFile)

        this.setState({ loading: true, prediction: "", confidence: "" })

        try {
            const response = await axios.post(
                "http://127.0.0.1:5000/predict",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data"
                    }
                }
            )

            this.setState({
                prediction: response.data.prediction,
                confidence: response.data.confidence,
                loading: false
            })

        } catch (error) {
            console.error(error)
            alert("Prediction failed. Please try again.")
            this.setState({ loading: false })
        }
    }

    handleRemoveImage = () => {
        if (this.state.previewUrl) {
            URL.revokeObjectURL(this.state.previewUrl)
        }

        this.setState({
            ecgFile: null,
            previewUrl: "",
            prediction: "",
            confidence: ""
        })
    }


    render(){
        const { loading, prediction, confidence } = this.state

        return(
          <div className="bg-con">
            <div className="head-con">
                <span className="icon">
                    <PiPulseBold />
                </span>
                <h1 className="main-head">Prediction Of Chronic Disease</h1>
            </div>

            <p className="sub-text">
                Enter clinical parameters and upload ECG data for AI-powered health risk assessment
            </p>

            <div className="card-con">

                <div className="top-con">
                    <h2>Clinical Data Input</h2>
                    <p>Please provide accurate information for the best prediction results</p>
                </div>

                {/* ECG Upload */}
                <div className="ecg-upload-container">
                    <label className="ecg-upload-box">
                        <input
                            type="file"
                            hidden
                            accept=".png,.jpg,.jpeg"
                            onChange={this.handleFileChange}
                        />

                        {this.state.previewUrl ? (
                            <div className="ecg-preview-wrapper">
                                <img
                                    src={this.state.previewUrl}
                                    alt="ECG Preview"
                                    className="ecg-preview-img"
                                />
                                <span
                                    className="remove-img-btn"
                                    onClick={this.handleRemoveImage}
                                >
                                    ✕
                                </span>
                            </div>
                        ) : (
                            <>
                                <FiUploadCloud className="upload-icon" />
                                <p className="upload-subtext">
                                    Supported formats: PNG, JPG, JPEG
                                </p>
                            </>
                        )}
                    </label>
                </div>

                {/* Predict Button */}
                <div className="predict-btn-container">
                    <button
                        onClick={this.handlePredict}
                        className="predict-btn"
                        disabled={loading}
                    >
                        <PiPulseBold className="btn-icon" />
                        {loading ? "Predicting..." : "Predict Risk"}
                    </button>
                </div>

                {/* Loader */}
                    {loading && <div className="spinner"></div>}

                {/* Result */}
                {prediction && (
                    <div className="total-res-con">
                        <div className="result-con">
                            <h3>Prediction Result</h3>
                            <p><b>Disease : </b> {prediction}</p>
                           <p><b>Confidence : </b> {(confidence * 100).toFixed(2)} %</p>
                        </div>
                    </div>
                )}

            </div>
          </div>
        )
    }
}

export default Home
