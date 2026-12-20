# PlusW_Class3_Nginx
Nginx Assignment for class 3 of the PlusW Japanese + DevOps course

What I saw and did (raw notes. Screenshots are in the .docx file)

I first launched a simple ubuntu instance with defaults (t3.micro, the base ubuntu 26 LTS AMI, security key pair, etc.)

I accessed the instance through my local system's SSH using the key pair file. 
ssh -i <keyHere>.pem ubuntu@<myIPhere>
I updated the OS then installed and ran nginx using the following commands:
sudo apt install nginx -y
nginx -v
sudo systemctl enable --now nginx
sudo systemctl status nginx

I checked if it was loading on my browser (it was)

I tried basic commands:
    9  sudo systemctl stop nginx
   10  sudo systemctl status nginx
   11  sudo systemctl start nginx
   12  sudo systemctl restart nginx
   13  sudo systemctl reload nginx
   14  sudo systemctl enable nginx

   17  ls /etc/nginx
   18  ls /var/log/nginx
   19  head /var/log/nginx/access.log
   20  ls /var/www/html

Asked PlusW Claude to create the relevant files and placed them in relevant folders on my local machine's git repo folder.
(added responsiveness, dark mode, self-populated info, etc.
other  requirements like custom font, all required sections, responsive, toggle-able dark mode button, etc.) also added

I then used SCP to one-time copy my entire website folder to my EC2 instance / VM.
scp -i PlusW_Class_3And4_Key.pem -r PlusW_Class3_Nginx/ ubuntu@98.84.181.66:/home/ubuntu

Then when I run ls or ls ~ I get the folder PlusW_.... in the right place!

I then deleted all my files to use the git method instead

I then tried the git method (git init, git add, git commit, git remote add origin, git push )

I added the files to my /var/www/saad-site folder (so nginx can actaully view and serve it)

   12  git clone github.com/MelonBun8/PlusW_Class3_Nginx
   13  git clone github.com/MelonBun8/PlusW_Class3_Nginx/
   14  git clone https://www.github.com/MelonBun8/PlusW_Class3_Nginx/
   15  clear
   16  ls
   17  cd PlusW_Class3_Nginx/
   18  git status
   19  sudo mkdir -p /var/www/saad-site
   20  sudo cp -r ~/PlusW_Class3_Nginx/* /var/www/saad-site
   21  ls -l /var/www/saad-site

Next, I changed permissiosn of the folders and files, changing the owner to nginx owner (www-data):
   29  sudo chown -R www-data:www-data /var/www/saad-site
   30  ls -l /var/www
   31  sudo find /var/www/mysite -type d -exec chmod 755 {} \;
   32  sudo find /var/www/saad-site -type d -exec chmod 755 {} \;
   33  sudo find /var/www/saad-site -type f -exec chmod 644 {} \;
   34  ls -l /var/www/saad-site

Then, I setup an nginx config block / file on m yEC2 server using AI-generated code:
sudo nano /etc/nginx/sites-available/mysite

   40  sudo nano /etc/nginx/sites-available/saad-site
   43  sudo ln -s /etc/nginx/sites-available/saad-site /etc/nginx/sites-enabled/saad-site
   44  sudo rm /etc/nginx/sites-enabled/default
   46  sudo nginx -t
   48  sudo systemctl reload nginx

After this, my site was working successfully!


Now I will try to deliberately cause a 502 error:

I changed the nginx config file to also have the /api route without setting up the listener in my main app. This lead to 502 error (upon curling or on browser)

Tried debug commands:

   40  sudo systemctl status nginx
   41  sudo nginx -t
   42  sudo tail -n 5 /var/log/nginx/error.log
   43  sudo ss -tlnp | grep -E ':(80|3000)\b'
   44  sudo tail -f /var/log/nginx/access.log


A quick nohup python listener allowed me to setup a quick python server to listen on that speicified 3000 port. This removed the 502 error.
I then stopped the python process, removed the location block from the config file so it's back to 404 on the /api endpoint

   48  mkdir -p ~/api/api && echo '{"message":"hello from
backend"}' > ~/api/api/hello
   49  cd ~/api && nohup python3 -m http.server 3000 --bind
   50  cd ~/api && nohup python3 -m http.server 3000 --bind
   51  clear
   52  cd ~/api && nohup python3 -m http.server 3000 --bind
   53  cd ~/api && nohup python3 -m http.server 3000 --bind 127.0.0.1 > ~/api.log 2>&1 &
   54  pkill -f "http.server 3000"
   55  cd ..
   56  sudo nano /etc/nginx/sites-available/saad-site
   57  sudo systemctl reload nginx

Next, I will try recreating more errors and fixing them: (all ran and fixed, screenshots in docx)
(403, 404, emerg, timeout security group error)
   59  sudo chmod 000 /var/www/saad-site/index.html
   60  curl -I http://localhost
   61  sudo tail -n 1 /var/log/nginx/error.log
   62  sudo chown www-data:www-data /var/www/mysite/index.html
   63  sudo chown www-data:www-data /var/www/saad-site/index.html
   64  curl -I http://localhost
   65  sudo chmod 644 /var/www/mysite/index.html
   66  sudo chmod 644 /var/www/saad-site/index.html
   67  curl -I http://localhost
   68  clear
   69  sudo nano /etc/nginx/sites-available/saad-site
   70  sudo nginx -t && sudo systemctl reload nginx
   71  curl -I http://localhost
   72  sudo tail -n 1 /var/log/nginx/error.log
   73  curl -I http://localhost
   74  sudo tail -n 1 /var/log/nginx/error.log
   75  sudo nano /etc/nginx/sites-available/saad-site
   76  sudo nginx -t && sudo systemctl reload nginx
   77  curl -I http://localhost
   78  sudo tail -n 1 /var/log/nginx/error.log
   79  sudo tail -n 8 /var/log/nginx/error.log
   80  clear
   81  history
   82  sudo tail -n 10 /var/log/nginx/access.log
   83  curl -I http://localhost
   84  sudo tail -n 10 /var/log/nginx/access.log
   85  sudo nano /etc/nginx/sites-available/saad-site
   86  sudo nginx -t && sudo systemctl reload nginx
   87  curl -I http://localhost
   88  clear
   89  curl http://98.84.181.66/api/
   90  curl http://98.84.181.66/
   91  curl -m 10 -I http://98.84.181.66/
   92  sudo nano /etc/nginx/sites-available/saad-site
   93  sudo nginx -t
   94  sudo nano /etc/nginx/sites-available/saad-site
   95  sudo nginx -t
   96  ls -la /etc/nginx/sites-enabled/saad-site
   97  sudo nginx -T 2>/dev/null | grep -n -C 5 "saad-site".
   98  sudo nginx -T 2>/dev/null | grep -n -C 5 "saad-site"
   99  nginx -t
  100  sudo nginx -t
  101  type -a nginx && which nginx
  102  sudo sh -c 'command -v nginx; ls -la "$(command -v nginx)"'
  103  dpkg-divert --list '*nginx*' ; dpkg -V nginx-core nginx 2>/dev/null | head -n 20
  104  Run `sudo nginx -t -c /dev/stdin <<'EOF'


  105  sudo nginx -t -c /dev/stdin <<'EOF'
  106  c;ear
  107  clear
  108  c;ear
  109  sudo nginx -t -c /dev/stdin <<'EOF'
  110  sudo nginx -t
  111  sudo nano /etc/nginx/sites-available/saad-site
  112  sudo nginx -t
  113  clear


  THEN I tried different versions of curl (regular, -I, and -v) Tried all 3, standard just gave raw response (static html file in my case), -I gave header info only, -v gave verbose (header AND response info)

  THEN I moved noto TASK 2

  # TASK 2
  I setup an elastic IP, I converted this elastic IP to a proper sslip URL: http://54-175-95-237.sslip.io/
nslookup works too

changed server_name in the config file (/etc/nginx/sites-available/saad-site)
now curl to this website works

Next, I installed and setup certbot:
 sudo apt install certbot python3-certbot-nginx -y
 sudo certbot --nginx -d  54-175-95-237.sslip.io -d www.54-175-95-237.sslip.io
 (the above command generated the certificate)
 sudo grep -nE 'listen|server_name|ssl_certificate|return 301' /etc/nginx/sites-enabled/saad-site
Above now returns the 301 issue, if not then can modify the config file in sites-available to do it yourself:
    listen 80;
    server_name 54-175-95-237.sslip.io www.54-175-95-237.sslip.io;
    return 301 https://$host$request_uri; # managed by Certbot
Then tested certbot certificate time left:
   65  sudo certbot renew --dry-run
   66  systemctl list-timers | grep certbot
   67  sudo certbot certificates
Ultra lastly I also ran some basic padlock responses, TLS full certificate output to ensure SSL certificate recognized and logged here properly too.
curl -v https://54-175-95-237.sslip.io 2>&1 | head -n 30