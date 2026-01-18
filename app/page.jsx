
import Feed from '../components/Feed';

const Home = () => {
  return (
    <section className="w-full flex-center flex-col">
        <h1 className="text-4xl md:text-6xl font-extrabold text-center">
           Discover and share AI prompt
         <br className='max-md:hidden' />
         <span className='orange_gradient 
         text-center'> AI-Powered Prompt</span>
        </h1> 
        <p className='desc text-center'> promptopia is an open source AI prompting tool for modern world  
          to discover,create and share creative prompts</p>
        
        <Feed />
        </section>
  );
}


export default Home