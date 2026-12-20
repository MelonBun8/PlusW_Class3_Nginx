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

