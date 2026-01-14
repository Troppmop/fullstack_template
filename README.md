# guide to creating skeleton fullstack project
prerequisites: 
must have python installed
must have pip installed and configured to path
must have react dev environment installed already

clone this repository:

git clone https://github.com/Troppmop/fullstack_template.git

enter root folder:

cd fullstack_template

install backend:

cd backend
py -m venv .venv
cd .venv/scripts
activate
cd ../..
pip install -r requirements.txt

goto root:

cd ..

install frontend:

cd frontend
npm install
npm install -D tailwindcss @tailwindcss/cli @tailwindcss/postcss autoprefixer

goto root:

cd ..

run backend:

cd backend
uvicorn main:app

open another terminal to the project root directory

run frontend:
cd frontend
npm run dev

visit localhost:5173 to verify fullstack application was configured successfully





