import { expect} from "@playwright/test";
import { test } from "../pages/base";
import {Usernoall, validUser} from "../test-data/users";

//set up นี้ทำให้ไม่ต้อง goto
test.beforeEach(async({loginPage}) => {
    await loginPage.goto();   
});

test('Input fields should display as the data that was filled', async({ loginPage }) => {
    
   // await loginPage.goto();

    await loginPage.filluser('test_user','password')

    expect(await loginPage.getUser()).toBe('test_user');
    expect(await loginPage.getPassword()).toBe('password');
});

test('Should show an error message if log in without a username', async({ loginPage }) => {
    await loginPage.filluser('','password')

    await loginPage.clickLogin();
    const message = await loginPage.getErrorMessage();
    console.log(message);
    expect(message).toContain('Username is required');
    await expect(loginPage.page).toHaveURL(loginPage.baseUrl);
});
test('Should show an error message if log in without a password', async({ loginPage }) => {
    await loginPage.filluser('test_user','')

    await loginPage.clickLogin();
    const message = await loginPage.getErrorMessage();
    console.log(message);
    expect(message).toContain('Password is required');
    await expect(loginPage.page).toHaveURL(loginPage.baseUrl);
});
test('Should show an error message if log in with both fields blank', async({ loginPage }) => {
    await loginPage.filluser('','')

    await loginPage.clickLogin();
    const message = await loginPage.getErrorMessage();
    console.log(message);
    expect(message).toContain('is required');
    await expect(loginPage.page).toHaveURL(loginPage.baseUrl);
});

//แก้นานมากเพราะ user.js ไม่มา ต้อง log ออกมาดูถ้าทำ forEach รอบหน้า เช็คดีๆ || แก้ง่ายมาหมากแค่ใส่ export แต่ ai ช้าจะให้เขียน code noob อย่างเดียว
validUser.forEach(({ username, password }) => {
    test(`Should log in successfully with valid credentials: ${username}`, async ({ loginPage }) => {
      await loginPage.filluser(username, password);
      await loginPage.clickLogin();

    //   await expect(loginPage.page).toHaveURL(/inventory/); //กรณีที่ ยืนยันการเปลี่นหน้าแล้วเป็นหน้าต่อไปที่กำหนด
    });
  });

  // Usernoall.forEach(({ username, password }) => {
  //   test(`Should logged in fails with an error message when using invalid credentials: ${username}`, async ({ loginPage }) => {
  //     await loginPage.filluser(username, password);
  //     await loginPage.clickLogin();

  //     const message = await loginPage.getErrorMessage();
  //     console.log(message);
  //     expect(message).toContain('is required');
  //     await expect(loginPage.page).toHaveURL(loginPage.baseUrl);
  //   });
  // });
// test('', async({ loginPage }) => {});
// test('', async({ loginPage }) => {});
// test('', async({ loginPage }) => {});