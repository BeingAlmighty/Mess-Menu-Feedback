import React, { useState } from 'react'
import { motion, useTransform, useScroll } from 'framer-motion'
import { useRef } from 'react'
import Lenis from 'lenis'
import { Menu, Star } from 'lucide-react'

const MenuSelection = ({ x_a, x_b, }) => {

    const [breakfastRatings, setBreakfastRatings] = useState({})
    const [lunchRatings, setLunchRatings] = useState({})
    const [dinnerRatings, setDinnerRatings] = useState({})

    const breakfastItems = [
        { id: 1, name: 'Idli' },
        { id: 2, name: 'Dosa' },
        { id: 3, name: 'Upma' },
        { id: 4, name: 'Poha' },
        { id: 5, name: 'Paratha' },
        { id: 6, name: 'Vada' },
        { id: 7, name: 'Uttapam' },
        { id: 8, name: 'Dhokla' },
        { id: 9, name: 'Samosa' },
        { id: 10, name: 'Chole Bhature' }
    ]

    const lunchItems = [
        { id: 1, name: 'Dal Rice' },
        { id: 2, name: 'Rajma Chawal' },
        { id: 3, name: 'Biryani' },
        { id: 4, name: 'Curd Rice' },
        { id: 5, name: 'Roti Sabzi' },
        { id: 6, name: 'Pulao' },
        { id: 7, name: 'Sambar Rice' },
        { id: 8, name: 'Jeera Rice' },
        { id: 9, name: 'Mixed Veg' },
        { id: 10, name: 'Paneer Curry' }
    ]

    const dinnerItems = [
        { id: 1, name: 'Chapati Dal' },
        { id: 2, name: 'Khichdi' },
        { id: 3, name: 'Fried Rice' },
        { id: 4, name: 'Sabzi Roti' },
        { id: 5, name: 'Dal Chawal' },
        { id: 6, name: 'Pasta' },
        { id: 7, name: 'Noodles' },
        { id: 8, name: 'Soup' },
        { id: 9, name: 'Palak Paneer' },
        { id: 10, name: 'Aloo Gobi' }
    ]

    const handleRating = (itemId, rating, mealType) => {
        if (mealType === 'breakfast') {
            setBreakfastRatings(prev => ({
                ...prev,
                [itemId]: rating
            }))
        } else if (mealType === 'lunch') {
            setLunchRatings(prev => ({
                ...prev,
                [itemId]: rating
            }))
        } else if (mealType === 'dinner') {
            setDinnerRatings(prev => ({
                ...prev,
                [itemId]: rating
            }))
        }
    }

    // Helper function to get selection count for each meal
    const getSelectionCount = (ratings) => {
        return Object.keys(ratings).filter(key => ratings[key] > 0).length
    }

    // Helper function to validate exactly 7 selections
    const isValidSelection = (ratings) => {
        return getSelectionCount(ratings) === 7
    }

    // Helper function to get missing count
    const getMissingCount = (ratings) => {
        const selected = getSelectionCount(ratings)
        return Math.max(0, 7 - selected)
    }

    // Selection counter component
    const SelectionCounter = ({ ratings, mealType, themeColor }) => {
        const selectedCount = getSelectionCount(ratings)
        const missing = getMissingCount(ratings)
        const isValid = isValidSelection(ratings)

        return (
            <div className={`mb-4 p-3 rounded-lg border-2 ${isValid
                    ? `border-green-500 bg-green-900/20`
                    : missing > 0
                        ? `border-red-500 bg-red-900/20`
                        : `border-${themeColor}-500 bg-${themeColor}-900/20`
                }`}>
                <div className="text-center">
                    <span className={`font-semibold ${isValid ? 'text-green-400' : missing > 0 ? 'text-red-400' : `text-${themeColor}-400`
                        }`}>
                        {selectedCount}/7 items selected
                    </span>
                    {missing > 0 && (
                        <div className="text-red-400 text-sm mt-1">
                            Please select {missing} more item{missing !== 1 ? 's' : ''}
                        </div>
                    )}
                    {isValid && (
                        <div className="text-green-400 text-sm mt-1">
                            ✓ Perfect! You've selected exactly 7 items
                        </div>
                    )}
                </div>
            </div>
        )
    }

    const StarRating = ({ itemId, currentRating, mealType }) => {
        return (
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        onClick={() => handleRating(itemId, star, mealType)}
                        className="hover:scale-110 transition-transform"
                    >
                        <Star
                            size={20}
                            className={`${star <= (currentRating || 0)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-400'
                                } hover:text-yellow-400`}
                        />
                    </button>
                ))}
            </div>
        )
    }

    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })
    const x = useTransform(scrollYProgress, [0, 1], [x_a, x_b])
    return (
        <div ref={ref} className='bg-zinc-700 h-[300vh] relative'>
            <h1 className='text-5xl font-bold absolute top-0'>Mess Menu Selection</h1>
            <div
                style={{ perspective: 1000 }}
                className='h-screen flex bg-amber-300 gap-5 overflow-hidden no-scrollbar items-center justify-center sticky top-0'>
                <motion.div
                    style={{
                        x,
                        transformStyle: "preserve-3d",
                    }
                    }
                    className="flex gap-5 absolute left-0">
                    <div className="box1 rounded-2xl bg-zinc-800 h-[80vh] w-[70vw] p-6 overflow-y-auto">
                        <div className="text-white">
                            <h2 className="text-3xl font-bold mb-6 text-center text-amber-400">
                                Rate Breakfast Items
                            </h2>
                            <SelectionCounter
                                ratings={breakfastRatings}
                                mealType="breakfast"
                                themeColor="amber"
                            />
                            <div className="bg-zinc-900 rounded-lg p-4">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-zinc-700">
                                            <th className="text-left py-3 px-2 text-amber-400">Item</th>
                                            <th className="text-center py-3 px-2 text-amber-400">Rating</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {breakfastItems.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className={`border-b border-zinc-700 hover:bg-zinc-800 transition-colors ${index % 2 === 0 ? 'bg-zinc-900' : 'bg-zinc-850'
                                                    }`}
                                            >
                                                <td className="py-4 px-2">
                                                    <span className="font-semibold text-white">
                                                        {item.name}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-2 text-center">
                                                    <StarRating
                                                        itemId={item.id}
                                                        currentRating={breakfastRatings[item.id]}
                                                        mealType="breakfast"
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="mt-6 text-center">
                                    <button
                                        className={`font-semibold py-2 px-6 rounded-lg transition-colors ${isValidSelection(breakfastRatings)
                                                ? 'bg-amber-500 hover:bg-amber-600 text-black'
                                                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                            }`}
                                        disabled={!isValidSelection(breakfastRatings)}
                                        onClick={() => {
                                            if (isValidSelection(breakfastRatings)) {
                                                console.log('Breakfast Ratings:', breakfastRatings)

                                            }
                                        }}
                                    >
                                        Submit Breakfast Ratings
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="box2 rounded-2xl bg-zinc-800 h-[80vh] w-[70vw] p-6 overflow-y-auto">
                        <div className="text-white">
                            <h2 className="text-3xl font-bold mb-6 text-center text-green-400">
                                Rate Lunch Items
                            </h2>
                            <SelectionCounter
                                ratings={lunchRatings}
                                mealType="lunch"
                                themeColor="green"
                            />
                            <div className="bg-zinc-900 rounded-lg p-4">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-zinc-700">
                                            <th className="text-left py-3 px-2 text-green-400">Item</th>
                                            <th className="text-center py-3 px-2 text-green-400">Rating</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {lunchItems.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className={`border-b border-zinc-700 hover:bg-zinc-800 transition-colors ${index % 2 === 0 ? 'bg-zinc-900' : 'bg-zinc-850'
                                                    }`}
                                            >
                                                <td className="py-4 px-2">
                                                    <span className="font-semibold text-white">
                                                        {item.name}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-2 text-center">
                                                    <StarRating
                                                        itemId={item.id}
                                                        currentRating={lunchRatings[item.id]}
                                                        mealType="lunch"
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="mt-6 text-center">
                                    <button
                                        className={`font-semibold py-2 px-6 rounded-lg transition-colors ${isValidSelection(lunchRatings)
                                                ? 'bg-green-500 hover:bg-green-600 text-black'
                                                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                            }`}
                                        disabled={!isValidSelection(lunchRatings)}
                                        onClick={() => {
                                            if (isValidSelection(lunchRatings)) {
                                                console.log('Lunch Ratings:', lunchRatings)

                                            }
                                        }}
                                    >
                                        Submit Lunch Ratings
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="box3 rounded-2xl bg-zinc-800 h-[80vh] w-[70vw] p-6 overflow-y-auto">
                        <div className="text-white">
                            <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">
                                Rate Dinner Items
                            </h2>
                            <SelectionCounter
                                ratings={dinnerRatings}
                                mealType="dinner"
                                themeColor="blue"
                            />
                            <div className="bg-zinc-900 rounded-lg p-4">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-zinc-700">
                                            <th className="text-left py-3 px-2 text-blue-400">Item</th>
                                            <th className="text-center py-3 px-2 text-blue-400">Rating</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {dinnerItems.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className={`border-b border-zinc-700 hover:bg-zinc-800 transition-colors ${index % 2 === 0 ? 'bg-zinc-900' : 'bg-zinc-850'
                                                    }`}
                                            >
                                                <td className="py-4 px-2">
                                                    <span className="font-semibold text-white">
                                                        {item.name}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-2 text-center">
                                                    <StarRating
                                                        itemId={item.id}
                                                        currentRating={dinnerRatings[item.id]}
                                                        mealType="dinner"
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div className="mt-6 text-center">
                                    <button
                                        className={`font-semibold py-2 px-6 rounded-lg transition-colors ${isValidSelection(dinnerRatings)
                                                ? 'bg-blue-500 hover:bg-blue-600 text-black'
                                                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                            }`}
                                        disabled={!isValidSelection(dinnerRatings)}
                                        onClick={() => {
                                            if (isValidSelection(dinnerRatings)) {
                                                console.log('Dinner Ratings:', dinnerRatings)

                                            }
                                        }}
                                    >
                                        Submit Dinner Ratings
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="box4 rounded-2xl bg-zinc-800 h-[80vh] w-[70vw]"></div>
                    {/* <div className="box rounded-2xl bg-zinc-800 h-[350px] w-[350px]"></div>
                    <div className="box rounded-2xl bg-zinc-800 h-[350px] w-[350px]"></div>
                    <div className="box rounded-2xl bg-zinc-800 h-[350px] w-[350px]"></div>
                    <div className="box rounded-2xl bg-zinc-800 h-[350px] w-[350px]"></div>
                    <div className="box rounded-2xl bg-zinc-800 h-[350px] w-[350px]"></div> */}
                </motion.div>
            </div>

        </div>
    )
}

export default MenuSelection
