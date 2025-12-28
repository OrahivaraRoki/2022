---
featureId: winforms-expert
description: 코딩 에이전트에는 이제 팀 전문가가 작성한 WinForms 개발용 특수 지침이 포함됩니다.
title: WinForms Expert 에이전트
thumbnailImage: ../media/winforms-expert.png
area: Desktop

---


WinForms 전문가 에이전트는 WinForms 개발의 세부적인 문제를 해결하는 데 도움이 되는 종합 안내서입니다. 다음과 같은 여러 중요한 영역을 다룹니다.

**디자이너 코드와 일반 코드**: WinForms 프로젝트에는 디자이너가 생성한 직렬화 코드와 최신 비즈니스 로직이라는 두 가지 뚜렷한 코드 컨텍스트가 있습니다. 에이전트는 각 컨텍스트에서 사용할 수 있는 C# 기능을 파악하고 있습니다.

**최신 .NET 패턴**: 에이전트는 .NET 8~10을 완전히 반영하며, 다음을 포함합니다.

- 커뮤니티 도구 키트를 활용한 MVVM 데이터 바인딩 패턴
- 올바른 InvokeAsync 오버로드와 함께하는 Async/await 패턴.
- 다크 모드 지원 및 고해상도(DPI) 인식.
- 적절한 위치에서의 Nullable 참조 형식(NRT) 사용.

**레이아웃 모범 사례**: 다양한 화면 크기와 배율에서 작동하는 반응형 DPI 인식 레이아웃을 위해 *TableLayoutPanel* 및 *FlowLayoutPanel* 사용에 대한 지침을 제공합니다.

**CodeDOM serialization 관리**: WinForms 디자이너에서 속성 직렬화에 대한 중요한 규칙을 배우고, `[DefaultValue]`속성과 `ShouldSerialize*()` 메서드 사용 시 흔히 발생하는 문제를 피할 수 있습니다.

**예외 처리**: 비동기 이벤트 처리기 및 애플리케이션 수준 예외 처리에 적절한 패턴을 사용하여 프로세스 충돌을 방지합니다.

에이전트의 지침은 컨트롤 명명 규칙부터 접근성 요구 사항까지 모든 내용을 자세히 다룹니다. 마치 시니어 WinForms 아키텍트가 코드의 모든 줄을 검토하는 것과 같습니다.
