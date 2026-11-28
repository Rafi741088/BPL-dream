
import React from 'react';
import bg from '../../../assets/bg-shadow.png';
import bannerImage from '../../../assets/banner-main.png';

function Banner() {
  return (
    <section className="  relative flex h-[90vh] w-full items-center justify-center bg-cover rounded-2xl bg-center bg-no-repeat container mx-auto" style={{ backgroundImage: `url(${bg})`, backgroundColor: '#131313' }}>
      <div className="mx-auto w-full max-w-5xl text-center">
        <img
          src={bannerImage}
          alt="Banner"
          className="mx-auto mt-10 overflow-hidden  "
        />

        <h2 className="mt-8 text-2xl font-bold text-[#f4f5f4] md:text-3xl">
          Assemble Your Ultimate Dream 11 Cricket Team
        </h2>

        <p className="mt-3 leading-8 text-gray-600">
          Beyond Boundaries Beyond Limits

        </p>

        <div className="inline-block rounded-2xl border border-[#EEFF00] p-2 mt-6">
          <button className="rounded-xl bg-[#EEFF00] px-8 py-4 text-xl font-semibold text-black transition hover:brightness-95 active:scale-95">
            Claim Free Credit
          </button>
        </div>
      </div>
    </section>
  );
}

export default Banner;
