import { test, expect } from "../../fixtures/authenticated.fixture";
import type { Page } from "@playwright/test";
import { ProdutoPage } from "../../e2e/produto/produtoPage";

async function preencherDadosGeraisValidos(
  produtoPage: ProdutoPage,
): Promise<void> {
  await produtoPage.preencherDadosGerais(
    "Produto de teste",
    "TST-123",
    "Eletrônicos",
    "fisico",
    true,
  );
}

async function esperarFormularioRejeitarCadastro(
  page: Page,
  produtoPage: ProdutoPage,
): Promise<void> {
  await expect(produtoPage.validationAlert).toHaveText(
    "Corrija os campos destacados antes de salvar.",
  );
  await expect(
    page.getByRole("heading", { name: "Novo produto", exact: true }),
  ).toBeVisible();
  await expect(produtoPage.successToast).not.toBeVisible();
}

test.describe("Cadastro de produtos - EstoqueLab", () => {
  let produtoPage: ProdutoPage;

  test.beforeEach(async ({ page }) => {
    produtoPage = new ProdutoPage(page);

    await expect(produtoPage.newProductButton).toBeVisible();
  });

  test("PRODUTO-001 - Deve cadastrar um produto físico ativo", async () => {
    const nome = `Produto QA ${Date.now()}`;
    const sku = `QAT-${Math.floor(100 + Math.random() * 900)}`;

    await produtoPage.acessarCadastro();

    await produtoPage.preencherDadosGerais(
      nome,
      sku,
      "Eletrônicos",
      "fisico",
      true,
    );

    await produtoPage.preencherDadosPrecoEstoque(
      "199.90",
      "50",
      "5",
      "2027-12-31",
    );

    await produtoPage.salvarProduto();

    await expect(produtoPage.successToast).toBeVisible();
  });

  test("PRODUTO-002 - Não deve cadastrar produto sem os dados gerais obrigatórios", async ({
    page,
  }) => {
    await produtoPage.acessarCadastro();
    await produtoPage.salvarProduto();

    await expect(produtoPage.productNameValidation).toBeVisible();
    await expect(produtoPage.productSkuValidation).toBeVisible();
    await expect(produtoPage.productCategoryValidation).toBeVisible();
    await esperarFormularioRejeitarCadastro(page, produtoPage);
  });

  test("PRODUTO-003 - Não deve aceitar nome curto ou SKU fora do formato", async ({
    page,
  }) => {
    await produtoPage.acessarCadastro();
    await produtoPage.preencherDadosGerais(
      "ab",
      "badsku",
      "Eletrônicos",
      "fisico",
    );
    await produtoPage.salvarProduto();

    await expect(produtoPage.productNameValidation).toBeVisible();
    await expect(produtoPage.productSkuValidation).toBeVisible();
    await esperarFormularioRejeitarCadastro(page, produtoPage);
  });

  test("PRODUTO-004 - Não deve aceitar preço igual a zero", async ({ page }) => {
    await produtoPage.acessarCadastro();
    await preencherDadosGeraisValidos(produtoPage);
    await produtoPage.preencherDadosPrecoEstoque("0", "5", "0", "");
    await produtoPage.salvarProduto();

    await expect(produtoPage.productPriceValidation).toBeVisible();
    await esperarFormularioRejeitarCadastro(page, produtoPage);
  });

  test("PRODUTO-005 - Não deve salvar produto sem informar o estoque", async ({
    page,
  }) => {
    await produtoPage.acessarCadastro();
    await preencherDadosGeraisValidos(produtoPage);
    await produtoPage.preencherDadosPrecoEstoque("10", "", "0", "");
    await produtoPage.salvarProduto();

    await expect(produtoPage.productStockValidation).toBeVisible();
    await esperarFormularioRejeitarCadastro(page, produtoPage);
  });
});
