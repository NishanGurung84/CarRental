import React, { useEffect, useState } from "react";
import { dummyMyBookingsData, assets } from "../assets/assets";
import Title from "../components/Title";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const currency = import.meta.env.VITE_CURRENCY;

  useEffect(() => {
    setBookings(dummyMyBookingsData);
  }, []);

  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-16 max-w-7xl mx-auto">
      <Title
        title="My Bookings"
        subTitle="View and manage your all car bookings"
        align="left"
      />

      <div className="mt-10 space-y-6">
        {bookings.map((booking, index) => (
          <div
            key={booking._id}
            className="relative p-5 border border-gray-200 rounded-lg"
          >
            {/* PRICE - TOP RIGHT */}
            <div className="absolute top-5 right-5 text-right">
              <p className="text-sm text-gray-500">Total Price</p>
              <h2 className="text-2xl font-semibold text-primary">
                {currency}{booking.price}
              </h2>
              <p className="text-xs text-gray-500">
                Booked on {booking.createdAt.split("T")[0]}
              </p>
            </div>

            {/* IMAGE + BOOKING COLUMN */}
            <div className="flex items-start gap-6">
              
              {/* IMAGE */}
              <img
                src={booking.car.image}
                alt={booking.car.brand}
                className="w-56 h-36 object-cover rounded-md"
              />

              {/* BOOKING INFO COLUMN */}
              <div className="flex flex-col gap-3">
                
                {/* BOOKING # + STATUS */}
                <div className="flex items-center gap-2">
                  <p className="px-3 py-1 text-xs bg-gray-100 rounded-full">
                    Booking #{index + 1}
                  </p>

                  <p
                    className={`px-3 py-1 text-xs rounded-full ${
                      booking.status === "confirmed"
                        ? "bg-green-400/15 text-green-600"
                        : "bg-red-400/15 text-red-600"
                    }`}
                  >
                    {booking.status}
                  </p>
                </div>

                {/* RENTAL PERIOD */}
                <div className="flex items-start gap-2">
                  <img
                    src={assets.calendar_icon_colored}
                    alt="calendar"
                    className="w-4 h-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500 text-sm">Rental Period</p>
                    <p className="text-sm">
                      {booking.pickupDate.split("T")[0]} –{" "}
                      {booking.returnDate.split("T")[0]}
                    </p>
                  </div>
                </div>

                {/* PICKUP LOCATION */}
                <div className="flex items-start gap-2">
                  <img
                    src={assets.location_icon_colored}
                    alt="location"
                    className="w-4 h-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500 text-sm">Pick-up Location</p>
                    <p className="text-sm">{booking.car.location}</p>
                  </div>
                </div>

              </div>
            </div>

            {/* CAR INFO - UNDER EVERYTHING */}
            <h3 className="text-lg font-semibold text-gray-900 mt-4">
              {booking.car.brand} {booking.car.model}
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              {booking.car.year} • {booking.car.category} • {booking.car.location}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBookings;
