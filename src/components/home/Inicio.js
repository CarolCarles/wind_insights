import React from "react";
import Card from "../ui/Card";

// Mesmo visual do ColumnMapper: rótulos de seção em maiúsculas e conteúdo
// dentro de caixas com contorno azul-claro, separadas por linhas tracejadas.
const SECTION_LABEL =
  "mb-1.5 text-left text-sm font-bold uppercase tracking-wide text-brand";
const GROUP =
  "rounded-lg border-[1.5px] border-brand-border bg-brand-soft px-3.5 py-2.5 text-left";
const DIVIDER = "my-2.5 border-t-[1.5px] border-dashed border-brand-border";

// `children` é o espaço onde a home encaixa o botão "Carregar dados".
export default function Inicio({ children }) {
  return (
    <Card
      title="Análise de Dados de Vento"
      centerTitle
      className="flex flex-col"
      bodyClassName="flex flex-1 flex-col p-5"
    >
      {/* ── Como usar ── */}
      <div>
        <div className={SECTION_LABEL}>Como usar:</div>
        <div className={GROUP}>
          <ol className="list-inside list-decimal space-y-1.5 leading-relaxed text-slate-700">
            <li>Carregue o arquivo CSV que deseja analisar.</li>
            <li>Em seguida, faça o mapeamento dos dados.</li>
            <li>Após o preenchimento, confirme seu mapeamento.</li>
            <li>Os gráficos serão gerados automaticamente.</li>
            <li>Use os filtros e as ferramentas para explorar os dados.</li>
          </ol>
        </div>
      </div>

      <div className={DIVIDER} />

      {/* ── Formato recomendado ── */}
      <div>
        <div className={SECTION_LABEL}>Formato recomendado do arquivo:</div>
        <div className={GROUP}>
          <div className="mx-auto w-fit max-w-full overflow-x-auto text-left font-mono text-sm text-slate-800">
            timestamp,velocidade,direcao
            <br />
            2021-09-16 18:00:00,8.51,53.95
          </div>
        </div>
      </div>

      <div className={DIVIDER} />

      {/* ── Cabeçalho ── */}
      <div>
        <div className={SECTION_LABEL}>Observações:</div>
        <div className={`${GROUP} space-y-2 text-sm leading-relaxed text-slate-700`}>
          <p>
            O cabeçalho é identificado automaticamente. Se houver cabeçalho, seus nomes serão
            listados como opções no mapeamento de dados.
          </p>
          <p>
            Caso contrário, as colunas receberão nomes genéricos (Coluna 1, Coluna 2, ...),
            numerados da esquerda para a direita, conforme a posição entre as vírgulas (ou pontos
            e vírgulas). Assim, será necessário saber qual informação se encontra em cada posição.
          </p>
          <p>
            Se a detecção automática estiver incorreta, corrija-a na opção "Arquivo tem
            cabeçalho", no mapeamento.
          </p>
        </div>
      </div>

      {children && (
        <div className="mt-auto flex flex-col items-center gap-3 pt-6">{children}</div>
      )}
    </Card>
  );
}