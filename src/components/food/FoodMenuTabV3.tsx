'use client';

import { useState } from 'react';
import DrinkCard from './DrinkCard';
import SingleFoodMenuTabV3 from './SingleFoodMenuTabV3';

interface DataType {
    id: number;
    tabData: {
        id: number;
        thumb: string;
        name: string;
        price: number;
        priceFull: number;
        leftInfo: string;
        rightInfo: string;
    }[];
}

const FoodMenuTabV3 = ({ list }: { list: DataType }) => {
    const [drink, setDrink] = useState<DataType['tabData'][number] | null>(null);

    return (
        <>
            <div className="info">
                {/* <ul className="meal-type">
                    <li>Half</li>
                    <li>Full</li>
                </ul> */}
                <ul className="meal-items">
                    {list.tabData.map(data =>
                        <SingleFoodMenuTabV3 data={data} key={data.id} onOpen={() => setDrink(data)} />
                    )}
                </ul>
                {drink && <DrinkCard drink={drink} onClose={() => setDrink(null)} />}
            </div>
        </>
    );
};

export default FoodMenuTabV3;