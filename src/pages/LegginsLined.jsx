import { useParams } from 'react-router-dom';
// import { heroByCategory } from '../features/legginsLinedGirls/heroData';
import HeroSec from '../features/legginsLinedGirls/HeroSec';
import BestSellers from '../ui/BestSellerCard';
import { heroByCategory } from '../features/legginsLinedGirls/heroData';

function LegginsLined() {
  const { category } = useParams();
  const hero = heroByCategory[category] || heroByCategory.women;

  return (
    <div>
      <HeroSec hero={hero} />  
<h1 className='text-black' >Leggins Page Test</h1>
      <section id="products" className="mx-auto max-w-[1280px] px-6 py-16">
        {/* منتجات الـ category */}
      </section>

      {/* <BestSellers /> */}
    </div>
  );
}

export default LegginsLined;