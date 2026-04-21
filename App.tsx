import { useState } from 'react';
import { Calculator, Info, BookOpen, Hammer, Ruler, Package, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import './App.css';

interface CalculationResult {
  concreteVolume: number;
  rebarLength: number;
  rebarWeight: number;
  sandVolume: number;
  gravelVolume: number;
  geotextileArea: number;
  filmArea: number;
  boardsCount: number;
  totalCostLeroy: number;
  totalCostCastorama: number;
  totalCostPetrovich: number;
}

function App() {
  const [length, setLength] = useState<number>(4.5);
  const [width, setWidth] = useState<number>(3);
  const [thickness, setThickness] = useState<number>(0.15);
  const [rebarDiameter, setRebarDiameter] = useState<number>(10);
  const [meshSize, setMeshSize] = useState<number>(0.15);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<CalculationResult | null>(null);

  const calculateMaterials = () => {
    // Объём бетона
    const concreteVolume = Math.ceil(length * width * thickness * 10) / 10;

    // Арматура
    const longBars = Math.floor(width / meshSize) + 1;
    const longLength = longBars * length;
    const transBars = Math.floor(length / meshSize) + 1;
    const transLength = transBars * width;
    const totalRebarLength = Math.ceil((longLength + transLength) * 2 * 10) / 10;
    
    // Вес арматуры (0.617 кг/м для Ø10, 0.888 кг/м для Ø12)
    const weightPerMeter = rebarDiameter === 10 ? 0.617 : 0.888;
    const rebarWeight = Math.ceil(totalRebarLength * weightPerMeter);

    // Подушка
    const sandVolume = Math.ceil(length * width * 0.15 * 10) / 10;
    const gravelVolume = Math.ceil(length * width * 0.15 * 10) / 10;

    // Геотекстиль и плёнка
    const area = length * width;
    const geotextileArea = Math.ceil(area * 1.1);
    const filmArea = Math.ceil(area * 1.1);

    // Опалубка
    const perimeter = (length + width) * 2;
    const boardsCount = Math.ceil(perimeter / 6);

    // Стоимость (по данным из проекта)
    const concretePrice = 4080;
    const rebarPrice = 115;
    const sandPriceLeroy = 2700;
    const sandPriceCastorama = 2600;
    const sandPricePetrovich = 2500;
    const gravelPriceLeroy = 3500;
    const gravelPriceCastorama = 3400;
    const gravelPricePetrovich = 3200;
    const geotextilePriceLeroy = 90;
    const geotextilePriceCastorama = 85;
    const geotextilePricePetrovich = 80;
    const filmPrice = 50;
    const boardPrice = 450;

    const totalCostLeroy = Math.round(
      concreteVolume * concretePrice +
      totalRebarLength * rebarPrice +
      sandVolume * sandPriceLeroy +
      gravelVolume * gravelPriceLeroy +
      geotextileArea * geotextilePriceLeroy +
      filmArea * filmPrice +
      boardsCount * boardPrice
    );

    const totalCostCastorama = Math.round(
      concreteVolume * concretePrice +
      totalRebarLength * rebarPrice +
      sandVolume * sandPriceCastorama +
      gravelVolume * gravelPriceCastorama +
      geotextileArea * geotextilePriceCastorama +
      filmArea * filmPrice +
      boardsCount * boardPrice
    );

    const totalCostPetrovich = Math.round(
      concreteVolume * concretePrice +
      totalRebarLength * rebarPrice +
      sandVolume * sandPricePetrovich +
      gravelVolume * gravelPricePetrovich +
      geotextileArea * geotextilePricePetrovich +
      filmArea * filmPrice +
      boardsCount * boardPrice
    );

    setResults({
      concreteVolume,
      rebarLength: totalRebarLength,
      rebarWeight,
      sandVolume,
      gravelVolume,
      geotextileArea,
      filmArea,
      boardsCount,
      totalCostLeroy,
      totalCostCastorama,
      totalCostPetrovich,
    });
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-slate-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <Hammer className="w-8 h-8 text-amber-400" />
            <h1 className="text-3xl font-bold">Армирование фундамента</h1>
          </div>
          <p className="text-slate-300 text-lg">
            Проектная работа: расчёт материалов для строительства бетонной площадки
          </p>
          <div className="mt-4 flex gap-2">
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-300">МБОУ Лицей №8</Badge>
            <Badge variant="secondary" className="bg-blue-500/20 text-blue-300">г.о. Солнечногорск</Badge>
            <Badge variant="secondary" className="bg-green-500/20 text-green-300">2026</Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="info" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Теория</span>
            </TabsTrigger>
            <TabsTrigger value="tech" className="flex items-center gap-2">
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">Технология</span>
            </TabsTrigger>
            <TabsTrigger value="calculator" className="flex items-center gap-2">
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Калькулятор</span>
            </TabsTrigger>
          </TabsList>

          {/* Info Tab */}
          <TabsContent value="info" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800">Виды фундаментов</CardTitle>
                <CardDescription>Основные типы фундаментов в строительстве</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-900 mb-2">Ленточный фундамент</h3>
                    <p className="text-sm text-blue-800">
                      Основание в виде полосы из железобетона, углублённое ниже уровня промерзания грунта. 
                      Используется для каменных строений с подвалами или гаражами.
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-2">Монолитная плита</h3>
                    <p className="text-sm text-green-800">
                      Сплошное основание для сложных грунтов (глинистые, торфяные). 
                      Выдерживает большие нагрузки и сохраняет целостность строения.
                    </p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <h3 className="font-semibold text-amber-900 mb-2">Свайный фундамент</h3>
                    <p className="text-sm text-amber-800">
                      Используется на склонах, промерзших, насыпных и слабых грунтах. 
                      Требует тщательного выбора опор и монолитного ростверка.
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <h3 className="font-semibold text-purple-900 mb-2">Столбчатый фундамент</h3>
                    <p className="text-sm text-purple-800">
                      Конструкция из отдельных столбов, связанных ригелями. 
                      Отличное решение для небольших построек и малоэтажного строительства.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800">Армирование фундамента</CardTitle>
                <CardDescription>Метод увеличения несущей способности конструкции</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700">
                  Армирование — это метод увеличения несущей способности конструкции при помощи материала 
                  с более высокими показателями прочности, чем у основы. Бетон хорошо выдерживает сжатие, 
                  но слаб на растяжение и изгиб.
                </p>
                
                <div className="grid md:grid-cols-3 gap-4 mt-4">
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-1">60-80%</div>
                    <div className="text-sm text-slate-600">Повышение прочности на растяжение</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-1">50+ лет</div>
                    <div className="text-sm text-slate-600">Срок службы железобетона</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-amber-600 mb-1">2-3×</div>
                    <div className="text-sm text-slate-600">Увеличение несущей способности</div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="font-semibold text-slate-800 mb-3">Виды арматуры</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 bg-white rounded border">
                      <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
                      <div>
                        <span className="font-medium">Стальная стержневая арматура</span>
                        <span className="text-slate-500 text-sm ml-2">— для фундаментов, стен, колонн</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded border">
                      <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
                      <div>
                        <span className="font-medium">Высокопрочная проволока</span>
                        <span className="text-slate-500 text-sm ml-2">— для тонких плит и перекрытий</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded border">
                      <div className="w-2 h-2 bg-slate-800 rounded-full"></div>
                      <div>
                        <span className="font-medium">Стеклопластиковая арматура</span>
                        <span className="text-slate-500 text-sm ml-2">— для агрессивных сред</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Tech Tab */}
          <TabsContent value="tech" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800">Технология строительства площадки</CardTitle>
                <CardDescription>Пошаговое руководство по созданию бетонной площадки для автомобиля</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">Подготовка основания</h3>
                      <p className="text-slate-600 text-sm mt-1">
                        Снимаем грунт на глубину 45 см. Укладываем геотекстиль перед щебнем, 
                        чтобы предотвратить смешивание слоёв.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">Подушка из щебня и песка</h3>
                      <p className="text-slate-600 text-sm mt-1">
                        Засыпаем слой щебня 15 см и утрамбовываем. Сверху — песок 15 см для выравнивания.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">Опалубка</h3>
                      <p className="text-slate-600 text-sm mt-1">
                        Изготавливаем опалубку из обрезной доски 150×40 мм по периметру площадки.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">4</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">Армирование</h3>
                      <p className="text-slate-600 text-sm mt-1">
                        Используем арматуру Ø10–12 мм (класс А500С или А400). Укладываем двухслойную 
                        сетку с ячейками 150×150 мм. Стержни связываем вязальной проволокой.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">5</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">Заливка бетона</h3>
                      <p className="text-slate-600 text-sm mt-1">
                        Применяем бетон марки не ниже М300. Заливаем с миксера, начиная с дальнего угла. 
                        Толщина плиты — 150 мм. Выравниваем виброрейкой.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">6</div>
                    <div>
                      <h3 className="font-semibold text-slate-800">Уход за бетоном</h3>
                      <p className="text-slate-600 text-sm mt-1">
                        Укрываем плёнкой и регулярно поливаем в течение 7 дней, чтобы бетон не трескался. 
                        После полного высыхания снимаем опалубку.
                      </p>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                  <h3 className="font-semibold text-amber-900 mb-2">Стандартные параметры (пример из проекта)</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-amber-700">Размеры:</span>
                      <span className="ml-1 font-medium">4,5 × 3 м</span>
                    </div>
                    <div>
                      <span className="text-amber-700">Толщина:</span>
                      <span className="ml-1 font-medium">150 мм</span>
                    </div>
                    <div>
                      <span className="text-amber-700">Арматура:</span>
                      <span className="ml-1 font-medium">Ø10 мм</span>
                    </div>
                    <div>
                      <span className="text-amber-700">Ячейки:</span>
                      <span className="ml-1 font-medium">150×150 мм</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Calculator Tab */}
          <TabsContent value="calculator" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 flex items-center gap-2">
                  <Calculator className="w-6 h-6" />
                  Калькулятор материалов
                </CardTitle>
                <CardDescription>
                  Рассчитайте необходимое количество материалов и стоимость строительства
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="length">
                          <Ruler className="w-4 h-4 inline mr-1" />
                          Длина (м)
                        </Label>
                        <Input
                          id="length"
                          type="number"
                          step="0.1"
                          value={length}
                          onChange={(e) => setLength(parseFloat(e.target.value) || 0)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="width">
                          <Ruler className="w-4 h-4 inline mr-1" />
                          Ширина (м)
                        </Label>
                        <Input
                          id="width"
                          type="number"
                          step="0.1"
                          value={width}
                          onChange={(e) => setWidth(parseFloat(e.target.value) || 0)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="thickness">Толщина плиты (м)</Label>
                      <Input
                        id="thickness"
                        type="number"
                        step="0.01"
                        value={thickness}
                        onChange={(e) => setThickness(parseFloat(e.target.value) || 0)}
                      />
                      <p className="text-xs text-slate-500">Стандартная толщина: 0.15 м (150 мм)</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rebar">Диаметр арматуры (мм)</Label>
                      <Input
                        id="rebar"
                        type="number"
                        value={rebarDiameter}
                        onChange={(e) => setRebarDiameter(parseInt(e.target.value) || 10)}
                      />
                      <p className="text-xs text-slate-500">Рекомендуется: 10-12 мм</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="mesh">Размер ячейки сетки (м)</Label>
                      <Input
                        id="mesh"
                        type="number"
                        step="0.05"
                        value={meshSize}
                        onChange={(e) => setMeshSize(parseFloat(e.target.value) || 0.15)}
                      />
                      <p className="text-xs text-slate-500">Стандарт: 0.15 м (150 мм)</p>
                    </div>

                    <Button 
                      onClick={calculateMaterials}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <Calculator className="w-4 h-4 mr-2" />
                      Рассчитать
                    </Button>
                  </div>

                  <div className="bg-slate-50 rounded-lg p-4">
                    <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
                      <Package className="w-5 h-5" />
                      Результаты расчёта
                    </h3>
                    
                    {showResults && results ? (
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white p-3 rounded border">
                            <div className="text-xs text-slate-500">Бетон М300</div>
                            <div className="text-lg font-bold text-blue-600">{results.concreteVolume} м³</div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="text-xs text-slate-500">Арматура Ø{rebarDiameter}</div>
                            <div className="text-lg font-bold text-blue-600">{results.rebarLength} м</div>
                            <div className="text-xs text-slate-400">(~{results.rebarWeight} кг)</div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="text-xs text-slate-500">Песок</div>
                            <div className="text-lg font-bold text-amber-600">{results.sandVolume} м³</div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="text-xs text-slate-500">Щебень 5-20 мм</div>
                            <div className="text-lg font-bold text-amber-600">{results.gravelVolume} м³</div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="text-xs text-slate-500">Геотекстиль</div>
                            <div className="text-lg font-bold text-green-600">{results.geotextileArea} м²</div>
                          </div>
                          <div className="bg-white p-3 rounded border">
                            <div className="text-xs text-slate-500">Плёнка ПВХ</div>
                            <div className="text-lg font-bold text-green-600">{results.filmArea} м²</div>
                          </div>
                          <div className="bg-white p-3 rounded border col-span-2">
                            <div className="text-xs text-slate-500">Доска 150×40×6000 мм</div>
                            <div className="text-lg font-bold text-slate-700">{results.boardsCount} шт</div>
                          </div>
                        </div>

                        <Separator />

                        <div>
                          <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                            <Wallet className="w-4 h-4" />
                            Стоимость в магазинах
                          </h4>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center p-3 bg-red-50 rounded border border-red-200">
                              <span className="font-medium text-red-900">Леруа Мерлен</span>
                              <span className="text-xl font-bold text-red-700">
                                {results.totalCostLeroy.toLocaleString()} ₽
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-orange-50 rounded border border-orange-200">
                              <span className="font-medium text-orange-900">Касторама</span>
                              <span className="text-xl font-bold text-orange-700">
                                {results.totalCostCastorama.toLocaleString()} ₽
                              </span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-green-50 rounded border border-green-200">
                              <span className="font-medium text-green-900">Петрович</span>
                              <span className="text-xl font-bold text-green-700">
                                {results.totalCostPetrovich.toLocaleString()} ₽
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-slate-500 mt-2">
                            * Цены актуальны на февраль-март 2026 года
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-slate-400 py-8">
                        <Calculator className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>Введите параметры и нажмите «Рассчитать»</p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm">
            Проектная работа «Армирование фундамента при строительстве жилых и нежилых помещений»
          </p>
          <p className="text-xs mt-2">
            Выполнил: Павлов Алексей, 10 класс | Руководитель: Круглов С.В.
          </p>
          <p className="text-xs mt-1">
            МБОУ Лицей №8, г.о. Солнечногорск, 2026
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
