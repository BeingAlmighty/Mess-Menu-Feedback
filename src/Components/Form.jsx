import React from 'react'
import Stepper, { Step } from './Stepper';
import { useState, useEffect } from 'react';

const Form = () => {
    const [hover, setHover] = useState(0)
    const [details, setDetails] = useState({
        name: '',
        department: '',
        rollNumber: '',
        hostelName: '',
        foodPreference: '',
        Rating: ''
    });
    const [Ratings, setRatings] = useState({
        Day1: '',
        Day2: '',
        Day3: '',
        Day4: '',
        Day5: '',
        Day6: '',
        Day7: ''
    })
    const [errors, setErrors] = useState({
        name: '',
        department: '',
        rollNumber: '',
        hostelName: ''
    });
    useEffect(() => {
      console.log(Ratings)
    }, [Ratings])
    
    useEffect(() => {
        console.log(details);
        return () => {
            console.log("Cleanup");
        }
    }, [details])

    const handleStringChange = (field, value) => {
        if (/^[A-Za-z\s]*$/.test(value)) {
            setDetails({ ...details, [field]: value });
            setErrors({ ...errors, [field]: '' });
        } else {
            setErrors({ ...errors, [field]: 'Please enter only letters.' });
        }
    };

    const handleRollNumberChange = (value) => {
        if (/^\d*$/.test(value)) {
            setDetails({ ...details, rollNumber: value });
            setErrors({ ...errors, rollNumber: '' });
        } else {
            setErrors({ ...errors, rollNumber: 'Please enter only numbers.' });
        }
    };

    return (
        <div className='bg-zinc-800 h-screen overflow-hidden flex justify-center items-center'>
            <Stepper
                initialStep={1}
                onStepChange={(step) => {
                    console.log(step);
                }}
                onFinalStepCompleted={() => console.log("All steps completed!")}
                backButtonText="Previous"
                nextButtonText="Next"
            >
                <Step>
                    <h2>Your Good Name Sir</h2>
                    <input required type='text' className='bg-zinc-300 px-3 py-2 rounded-md mt-2' value={details.name} onChange={(e) => handleStringChange('name', e.target.value)} placeholder="Please Enter your Name" />
                    {errors.name && <div className='text-red-500 mt-1'>{errors.name}</div>}
                </Step>
                <Step>
                    <h2>Your Department</h2>
                    <input required type='text' className='bg-zinc-300 px-3 py-2 rounded-md mt-2' value={details.department} onChange={(e) => handleStringChange('department', e.target.value)} placeholder="Department" />
                    {errors.department && <div className='text-red-500 mt-1'>{errors.department}</div>}
                </Step>
                <Step>
                    <h2>Your Roll Number</h2>
                    <input required type='number' min={1} max={999999} className='bg-zinc-300 w-full px-3 py-2 rounded-md mt-2' value={details.rollNumber} onChange={(e) => handleRollNumberChange(e.target.value)} placeholder="Roll Number" />
                    {errors.rollNumber && <div className='text-red-500 mt-1'>{errors.rollNumber}</div>}
                </Step>
                <Step>
                    <h2>Your Hostel's Name</h2>
                    <input required type='text' className='bg-zinc-300 px-3 py-2 rounded-md mt-2' value={details.hostelName} onChange={(e) => handleStringChange('hostelName', e.target.value)} placeholder="Hostel Name" />
                    {errors.hostelName && <div className='text-red-500 mt-1'>{errors.hostelName}</div>}
                </Step>
                <Step>
                    <h2>Food Prefrence</h2>
                    <div className='flex justify-between '>
                        <div className='flex justify-center items-center mx-5 mt-4 gap-2 text-white bg-[#008000] rounded-2xl px-4 py-2 border border-black/40 shadow-md '>
                            <input required className='bg-zinc-300 px-3 py-2 rounded-md' id='Veg' name='Preference' type='radio' onChange={(e) => setDetails({ ...details, foodPreference: "Veg" })} placeholder="Food Preferences?" />
                            <label htmlFor="">Veg</label>
                        </div>
                        <div className='flex justify-center items-center mx-5 mt-4 gap-2 bg-[#800020] text-white rounded-2xl px-4 py-2 border border-black/40 shadow-md '>
                            <input required className='bg-zinc-300 px-3 py-2 rounded-md' id='Non-Veg' name='Preference' type='radio' onChange={(e) => setDetails({ ...details, foodPreference: "Non-Veg" })} placeholder="Food Preferences?" />
                            <label htmlFor="">Non-Veg</label>
                        </div>
                    </div>
                </Step>
                <Step>
                    <h2>How much do you rate : Aloo Parantha , Rajma , Samosa , Aloo Sabji ?</h2>
                    <div className='flex justify-center items-center mt-2 '>
                        <div className="flex flex-row justify-center items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatings({ ...Ratings, Day1: star })}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`text-3xl transition-colors duration-300 focus:outline-none ${(hover || Ratings.Day1) >= star ? 'text-purple-700' : 'text-gray-300'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                </Step>
                <Step>
                    <h2>How much do you rate : Pav Bhaji , Kadhi Pakoda , Maggi, Sev Tamatar?</h2>
                    <div className='flex justify-center items-center mt-2 '>
                        <div className="flex flex-row justify-center items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatings({ ...Ratings, Day2: star })}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`text-3xl transition-colors duration-300 focus:outline-none ${(hover || Ratings.Day2) >= star ? 'text-purple-700' : 'text-gray-300'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                </Step>
                <Step>
                    <h2>How much do you rate: Methi Parantha, MixVeg Daal , Sandwich , Chhole ?</h2>
                    <div className='flex justify-center items-center mt-2 '>
                        <div className="flex flex-row justify-center items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatings({ ...Ratings, Day3: star })}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`text-3xl transition-colors duration-300 focus:outline-none ${(hover || Ratings.Day3) >= star ? 'text-purple-700' : 'text-gray-300'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                </Step>
                <Step>
                    <h2>How much do you rate: Ildi Sambar, Chhole Puri, Red Sauce Pasta, Banana , Biryani ?</h2>
                    <div className='flex justify-center items-center mt-2 '>
                        <div className="flex flex-row justify-center items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatings({ ...Ratings, Day4: star })}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`text-3xl transition-colors duration-300 focus:outline-none ${(hover || Ratings.Day4) >= star ? 'text-purple-700' : 'text-gray-300'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                </Step>
                <Step>
                    <h2>How much do you rate: Medu Vada, Daal MixVeg, Fruit Chaat, Manchurian ?</h2>
                    <div className='flex justify-center items-center mt-2 '>
                        <div className="flex flex-row justify-center items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatings({ ...Ratings, Day5: star })}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`text-3xl transition-colors duration-300 focus:outline-none ${(hover || Ratings.Day5) >= star ? 'text-purple-700' : 'text-gray-300'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                </Step>
                <Step>
                    <h2>How much do you rate: Chhole Bhature , Sambhar MixVeg, Poha, Kadhai Paneer ?</h2>
                    <div className='flex justify-center items-center mt-2 '>
                        <div className="flex flex-row justify-center items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatings({ ...Ratings, Day6: star })}
                                    onMouseEnter={() => setHover(star)}
                                    onMouseLeave={() => setHover(0)}
                                    className={`text-3xl transition-colors duration-300 focus:outline-none ${(hover || Ratings.Day6) >= star ? 'text-purple-700' : 'text-gray-300'
                                        }`}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>
                </Step>
            </Stepper>
        </div>
    )
}

export default Form
