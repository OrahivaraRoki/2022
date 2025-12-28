---
featureId: winforms-expert
description: Kodlama aracısı artık WinForms geliştirme için ekipteki uzmanlar tarafından hazırlanmış özel yönergeler içeriyor.
title: WinForms Uzman aracısı
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


WinForms Uzmanı aracısı, WinForms geliştirmenin ince zorluklarıyla başa çıkmanıza yardımcı olan kapsamlı bir kılavuzdur. Birkaç kritik alanı kapsamaktadır:

**Tasarımcı kodu ve normal kod**: WinForms projeleri iki ayrı kod bağlamı içerir - tasarımcı tarafından oluşturulan serileştirme kodu ve modern iş mantığı. Aracı her bağlamda hangi C# özelliklerini kullanabileceğinizi bilir.

**Modern .NET desenleri**: Aracı aşağıdakiler dahil olmak üzere .NET 8-10 için tam olarak güncelleştirilmiştir:

- Topluluk Araç Seti ile MVVM veri bağlama desenleri.
- Doğru InvokeAsync aşırı yüklemeleriyle zaman uyumsuz/await desenleri.
- Karanlık mod desteği ve yüksek DPI farkındalığı.
- Doğru yerlerde null atanabilir başvuru türleri (NTS).

**Düzen için en iyi uygulamalar**: Farklı ekran boyutları ve ölçeklendirme faktörleri arasında çalışan duyarlı, DPI uyumlu düzenler için *TableLayoutPanel* ve *FlowLayoutPanel* kullanma konusunda rehberlik alın.

**CodeDOM serileştirme yönetimi**: `[DefaultValue]`Öznitelikler ve`ShouldSerialize*()` yöntemlerle sık karşılaşılan tuzaklardan kaçınmak için WinForms tasarımcısında özellik serileştirme için kritik kuralları öğrenin.

**Özel durum işleme**: Zaman uyumsuz olay işleyicileri için uygun desenleri ve işlem kilitlenmelerini önlemek için uygulama düzeyi özel durum işlemeyi kullanın.

Aracı yönergeleri denetim adlandırma kurallarından erişilebilirlik gereksinimlerine kadar tüm ayrıntıları kapsamaktadır. Bu üst düzey bir WinForms mimarının kodunuzun her satırını gözden geçirmesi gibidir.
