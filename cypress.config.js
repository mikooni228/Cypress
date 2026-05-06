const { defineConfig } = require('cypress')
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor')
const createEsbuildPlugin = require('@badeball/cypress-cucumber-preprocessor/esbuild').createEsbuildPlugin
const neatCSV = require('neat-csv')
const excelToJson = require('convert-excel-to-json')
const fs = require('fs')
const mysql = require('mysql2/promise')
const ExcelJs = require('exceljs')


module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'custom-title',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  env: {
    url: 'https://rahulshettyacademy.com/',
  },
  retries: {
    runMode: 1,
  },
  e2e: {
    async setupNodeEvents(on, config) {
      // ✅ SQL query task
      on('task', {
        async queryDb(query) {
          const connection = await mysql.createConnection({
            host: 'database-1.cnqy0w60w3mr.eu-north-1.rds.amazonaws.com',
            user: 'admin',
            password: 'putinhuilo2019',
            database: 'cypress',
            port: 3306,
          })

          const [rows] = await connection.execute(query)
          await connection.end();
          return rows
        },

        // ✅ CSV parsing task
        async parseCsv(filename) {
          const fileContent = fs.readFileSync(filename)
          return await neatCSV(fileContent)
        },
        excelToJsonConverter(filePath) {
          const result = excelToJson({
            source: fs.readFileSync(filePath)
          })
          return result
        },

        //write excel test
        async writeExcelTest({ searchText, replaceText, change, filePath }) {

          const workbook = new ExcelJs.Workbook();
          await workbook.xlsx.readFile(filePath);
          const worksheet = workbook.getWorksheet('Sheet1');
          const output = await readExcel(worksheet, searchText);

          const cell = worksheet.getCell(output.row, output.column + change.colChange);
          cell.value = replaceText;
          
          //pending resolved rejected
          return workbook.xlsx.writeFile(filePath).then(() => {
            return true
          }).catch((error) => {
            return false
          })
        }
      })
      //read excel test
      async function readExcel(worksheet, searchText) {
        let output = { row: -1, column: -1 };
        worksheet.eachRow((row, rowNumber) => {
          row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
              output.row = rowNumber;
              output.column = colNumber;
            }
          })

        })
        return output;
      }

      // ✅ Add cucumber plugin
      await addCucumberPreprocessorPlugin(on, config)

      // ✅ Setup esbuild for Cucumber
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      return config;
    },

    specPattern: [
      'cypress/tests/**/*.feature',
      'cypress/tests/**/*.js',
    ],
    baseUrl: 'https://rahulshettyacademy.com/',
    experimentalStudio: true
  },

  fileServerFolder: 'E:/vs code project/CypressAutomation_2',
  downloadsFolder: 'cypress/downloads',
});
