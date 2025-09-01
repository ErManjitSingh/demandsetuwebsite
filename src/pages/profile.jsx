import { Avatar, Typography, Button } from '@material-tailwind/react';
import { MapPinIcon, BriefcaseIcon, BuildingLibraryIcon } from '@heroicons/react/24/solid';

export function Profile() {
  return (
    <>
      <section className="relative block h-[50vh]">
        <div className="bg-profile-background absolute top-0 h-full w-full scale-105 bg-[url('/img/background-3.png')] bg-cover bg-center" />
        <div className="absolute top-0 h-full w-full bg-black/60 bg-cover bg-center" />
      </section>
      <section className="relative bg-white py-16">
        <div className="relative -mt-40 mb-6 flex w-full min-w-0 flex-col break-words bg-white px-4">
          <div className="container mx-auto">
            <div className="flex flex-col justify-between lg:flex-row">
              <div className="relative flex items-start gap-6">
                <div className="-mt-20 w-40">
                  <Avatar
                    src="/img/team-5.png"
                    alt="Profile picture"
                    variant="circular"
                    className="h-full w-full"
                  />
                </div>
                <div className="mt-2 flex flex-col">
                  <Typography variant="h4" color="blue-gray">
                    Jenna Stones
                  </Typography>
                  <Typography variant="paragraph" color="gray" className="!mt-0 font-normal">
                    jena@mail.com
                  </Typography>
                </div>
              </div>

              <div className="mb-10 mt-10 flex flex-wrap items-center justify-between lg:-mt-5 lg:mb-0 lg:flex-col lg:justify-end lg:px-4">
                <Button className="w-fit bg-gray-900 lg:ml-auto">Conntect</Button>
                <div className="flex justify-start py-4 pt-8 lg:pt-4">
                  <div className="mr-4 p-3 text-center">
                    <Typography variant="lead" color="blue-gray" className="font-bold uppercase">
                      22
                    </Typography>
                    <Typography variant="small" className="text-blue-gray-500 font-normal">
                      Friends
                    </Typography>
                  </div>
                  <div className="mr-4 p-3 text-center">
                    <Typography variant="lead" color="blue-gray" className="font-bold uppercase">
                      10
                    </Typography>
                    <Typography variant="small" className="text-blue-gray-500 font-normal">
                      Photos
                    </Typography>
                  </div>
                  <div className="p-3 text-center lg:mr-4">
                    <Typography variant="lead" color="blue-gray" className="font-bold uppercase">
                      89
                    </Typography>
                    <Typography variant="small" className="text-blue-gray-500 font-normal">
                      Comments
                    </Typography>
                  </div>
                </div>
              </div>
            </div>
            <div className="container -mt-4 space-y-2">
              <div className="flex items-center gap-2">
                <MapPinIcon className="text-blue-gray-500 -mt-px h-4 w-4" />
                <Typography className="text-blue-gray-500 font-medium">
                  Los Angeles, California
                </Typography>
              </div>
              <div className="flex items-center gap-2">
                <BriefcaseIcon className="text-blue-gray-500 -mt-px h-4 w-4" />
                <Typography className="text-blue-gray-500 font-medium">
                  Solution Manager - Creative Tim Officer
                </Typography>
              </div>
              <div className="flex items-center gap-2">
                <BuildingLibraryIcon className="text-blue-gray-500 -mt-px h-4 w-4" />
                <Typography className="text-blue-gray-500 font-medium">
                  University of Computer Science
                </Typography>
              </div>
            </div>
            <div className="mb-10 py-6">
              <div className="flex w-full flex-col items-start lg:w-1/2">
                <Typography className="text-blue-gray-500 mb-6 font-normal">
                  An artist of considerable range, Jenna the name taken by Melbourne-raised,
                  Brooklyn-based Nick Murphy writes, performs and records all of his own music,
                  giving it a warm, intimate feel with a solid groove structure. An artist of
                  considerable range.
                </Typography>
                <Button variant="text">Show more</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white">
      </div>
    </>
  );
}

export default Profile;
