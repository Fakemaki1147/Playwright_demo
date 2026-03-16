import { Page } from '@playwright/test';

export class LoginPage {
    baseUrl = 'https://www.saucedemo.com/v1/index.html';
    locatorusername = '#user-name';
    locatorpassword = '#password';
    locatorButtonLogin = '#login-button';
    locatorErrorMessage = '[data-test = "error"]';

    /**
     * 
     * @param {Page} page 
     */

    constructor(page){
        this.page = page;
    }
    async goto(){
        await this.page.goto(this.baseUrl);
    }

    async filluser(username,password){
        await this.page.locator(this.locatorusername).fill(username);
        await this.page.locator(this.locatorpassword).fill(password);
    }

    async clickLogin(){
        await this.page.click(this.locatorButtonLogin); //กรณีทั้งหน้ามีปุ่มเดียว
        // await this.page.locator(this.locatorButtonLogin).nth(1).click(); //กรณีมีหลายปุ่มเลือกปุ่มได้ใน .nth
    }

    async getUser(){
        return await this.page.locator(this.locatorusername).inputValue()
    }

    async getPassword(){
        return await this.page.locator(this.locatorpassword).inputValue()
    }


    //ต้องใช้ try/catch เพราะ .textcontent() เป็น Promise<null | string> ถ้าไม่ get ค่าจะ error จึงจำเป็นต้องใช้ try เพื่อ ส่งค่าว่างกลับไปให้ code ทำงานต่อ
    async getErrorMessage(){
        try {

            return await this.page.locator(this.locatorErrorMessage).textContent() || "";

        } 
        catch (e) {

            return "";
        }
    }

    //ตรวจสอบว่า URL ปัจจุบันของหน้าเว็บตรงกับ URL ที่คาดหวังหรือไม่
    async isValidUrl(){
            console.log(this.page.url());
            console.log(this.page.url() === this.baseUrl);
    }
}
