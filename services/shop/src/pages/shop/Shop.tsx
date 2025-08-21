import { sum } from "@packages/shared/src/utils/sum";
import { Link } from "react-router-dom";
import { shopRoutes } from "@packages/shared/src/routes/shop";
const Shop = () => {
    return (
        <>
            <h3>SHOP PAGE</h3>
            <p>Sum of 1 and 2 is {sum(1, 2)}</p>

            <Link to={shopRoutes.second}>Go to second page</Link>
        </>
    );
};

export default Shop;
