"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HotKeyItemFactory = void 0;
const Log_1 = require("../../../../Core/Common/Log");
ProjectionPhotoItemDragCancelComponent_1 = require("../../../LevelGamePlay/ProjectionPhotoGameplay/ProjectionPhotoItemDragCancelComponent");
ConfigManager_1 = require("../../../Manager/ConfigManager");
AutoPilotRideShareBtnComponent_1 = require("../UIComponent/AutoPilot/AutoPilotRideShareBtnComponent");
BackComponent_1 = require("../UIComponent/BackComponent");
BagTagNavigationNextComponent_1 = require("../UIComponent/BagTagNavigationNextComponent");
BattleViewCameraComponent_1 = require("../UIComponent/BattleViewCameraComponent");
ClickBtnComponent_1 = require("../UIComponent/ClickBtnComponent");
ClickBtnInScrollComponent_1 = require("../UIComponent/ClickBtnInScrollComponent");
ClickBtnInScrollReleaseComponent_1 = require("../UIComponent/ClickBtnInScrollReleaseComponent");
ClickBtnInsideComponent_1 = require("../UIComponent/ClickBtnInsideComponent");
ClickBtnInsideReleaseComponent_1 = require("../UIComponent/ClickBtnInsideReleaseComponent");
ClickBtnReleaseComponent_1 = require("../UIComponent/ClickBtnReleaseComponent");
CloseBtnComponent_1 = require("../UIComponent/CloseBtnComponent");
CommonConsumeNavigationInsideNext_1 = require("../UIComponent/CommonConsumeNavigationInsideNext");
CommonConsumeNavigationNext_1 = require("../UIComponent/CommonConsumeNavigationNext");
CommonFilterResetComponent_1 = require("../UIComponent/CommonFilterResetComponent");
DangobrawlCancelComponent_1 = require("../UIComponent/DangobrawlCancelComponent");
DangobrawlJumpBackpackComponent_1 = require("../UIComponent/DangobrawlJumpBackpackComponent");
DangobrawlJumpBenchComponent_1 = require("../UIComponent/DangobrawlJumpBenchComponent");
DangobrawlJumpQucikCombineComponent_1 = require("../UIComponent/DangobrawlJumpQucikCombineComponent");
DangobrawlJumpShopComponent_1 = require("../UIComponent/DangobrawlJumpShopComponent");
DangobrawlLockShopGoodsComponent_1 = require("../UIComponent/DangobrawlLockShopGoodsComponent");
DangobrawlMoveRotateComponent_1 = require("../UIComponent/DangobrawlMoveRotateComponent");
DangobrawlOpenCombineTipsComponent_1 = require("../UIComponent/DangobrawlOpenCombineTipsComponent");
DangobrawlOpenItemTipsComponent_1 = require("../UIComponent/DangobrawlOpenItemTipsComponent");
DangobrawlReplaceComponent_1 = require("../UIComponent/DangobrawlReplaceComponent");
DangobrawlStartFightComponent_1 = require("../UIComponent/DangobrawlStartFightComponent");
DeselectPhotoStickerItemComponent_1 = require("../UIComponent/DeselectPhotoStickerItemComponent");
DraggableComponent_1 = require("../UIComponent/DraggableComponent");
DraggableInsideComponent_1 = require("../UIComponent/DraggableInsideComponent");
FollowItemComponent_1 = require("../UIComponent/FollowItemComponent");
FormationCancelChoseRoleComponent_1 = require("../UIComponent/FormationCancelChoseRoleComponent");
FormationChoseRoleComponent_1 = require("../UIComponent/FormationChoseRoleComponent");
FormationEditSortComponent_1 = require("../UIComponent/FormationEditSortComponent");
GamepadInteractComponent_1 = require("../UIComponent/GamepadInteractComponent");
HonamiStoryCancelComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryCancelComponent");
HonamiStoryCancelShowOnlyComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryCancelShowOnlyComponent");
HonamiStoryCollectComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryCollectComponent");
HonamiStoryDiscardComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryDiscardComponent");
HonamiStoryLockComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryLockComponent");
HonamiStoryMoveLeftComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryMoveLeftComponent");
HonamiStoryMoveRightComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryMoveRightComponent");
HonamiStoryPickUpDownComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryPickUpDownComponent");
HonamiStoryQuickEquipOffComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryQuickEquipOffComponent");
HonamiStoryQuickEquipOnComponent_1 = require("../UIComponent/HonamiStory/HonamiStoryQuickEquipOnComponent");
HonamiStorySellComponent_1 = require("../UIComponent/HonamiStory/HonamiStorySellComponent");
HonamiStroyLookComponent_1 = require("../UIComponent/HonamiStory/HonamiStroyLookComponent");
InstanceDungeonWorldClickComponent_1 = require("../UIComponent/InstanceDungeonWorldClickComponent");
InteractComponent_1 = require("../UIComponent/InteractComponent");
InteractReleaseComponent_1 = require("../UIComponent/InteractReleaseComponent");
InteractWheelComponent_1 = require("../UIComponent/InteractWheelComponent");
KujiLongTimeToTriggerComponent_1 = require("../UIComponent/KujiLongTimeToTriggerComponent");
LongPressComponent_1 = require("../UIComponent/LongPressComponent");
LongPressInsideComponent_1 = require("../UIComponent/LongPressInsideComponent");
LongTimeToTriggerComponent_1 = require("../UIComponent/LongTimeToTriggerComponent");
MapDragComponent_1 = require("../UIComponent/MapDragComponent");
MapInteractComponent_1 = require("../UIComponent/MapInteractComponent");
MapRogueQuicklyMoveComponent_1 = require("../UIComponent/MapRogueQuicklyMoveComponent");
MapTravelTaskNavigationNextComponent_1 = require("../UIComponent/MapTravelTaskNavigationNextComponent");
MarkBookComponent_1 = require("../UIComponent/MarkBookComponent");
MaskComponent_1 = require("../UIComponent/MaskComponent");
MatchThreeSwapPieceComponent_1 = require("../UIComponent/MatchThreeSwapPieceComponent");
MotorMusicSortCancelComponent_1 = require("../UIComponent/MotorMusicSortCancelComponent");
ZitherCameraZoomComponent_1 = require("../UIComponent/MusicalInstrument/ZitherCameraZoomComponent");
ZitherHighPitchComponent_1 = require("../UIComponent/MusicalInstrument/ZitherHighPitchComponent");
ZitherLowPitchComponent_1 = require("../UIComponent/MusicalInstrument/ZitherLowPitchComponent");
NavigationGroupComponent_1 = require("../UIComponent/NavigationGroupComponent");
NavigationNextLatest_1 = require("../UIComponent/NavigationNextLatest");
OpenRouletteSetViewComponent_1 = require("../UIComponent/OpenRouletteSetViewComponent");
PhantomArenaBattleCardCancelComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaBattleCardCancelComponent");
PhantomArenaBattleCardRecycleComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaBattleCardRecycleComponent");
PhantomArenaBattleCardSelectComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaBattleCardSelectComponent");
PhantomArenaBattleCardTipsComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaBattleCardTipsComponent");
PhantomArenaBattleLayoutHoistComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaBattleLayoutHoistComponent");
PhantomArenaBattleNavigationNextComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaBattleNavigationNextComponent");
PhantomArenaCardInfoComponent_1 = require("../UIComponent/PhantomArena/PhantomArenaCardInfoComponent");
PhonePetInteractComponent_1 = require("../UIComponent/PhonePetInteractComponent");
PhotographSetVisibleComponent_1 = require("../UIComponent/PhotographSetVisibleComponent");
PhotoMenuComponent_1 = require("../UIComponent/PhotoMenuComponent");
PhotoStickerItemScaleComponent_1 = require("../UIComponent/PhotoStickerItemScaleComponent");
PlotInteractComponent_1 = require("../UIComponent/PlotInteractComponent");
RewardTakeComponent_1 = require("../UIComponent/RewardTakeComponent");
RoleInteractComponent_1 = require("../UIComponent/RoleInteractComponent");
RouletteNavigationComponent_1 = require("../UIComponent/RouletteNavigationComponent");
RouletteSwitchToggleComponent_1 = require("../UIComponent/RouletteSwitchToggleComponent");
ScrollBarComponent_1 = require("../UIComponent/ScrollBarComponent");
ScrollBarInsideComponent_1 = require("../UIComponent/ScrollBarInsideComponent");
ScrollSwitchComponent_1 = require("../UIComponent/ScrollSwitchComponent");
SeekTraceInteractComponent_1 = require("../UIComponent/SeekTraceInteractComponent");
SelectPhotoStickerItemComponent_1 = require("../UIComponent/SelectPhotoStickerItemComponent");
ShipTowerAutoLeftTeamComponent_1 = require("../UIComponent/ShipTowerAutoLeftTeamComponent");
ShipTowerSwitchRightTeamComponent_1 = require("../UIComponent/ShipTowerSwitchRightTeamComponent");
ShowOnlyComponent_1 = require("../UIComponent/ShowOnlyComponent");
ShowOnlyLinkComponent_1 = require("../UIComponent/ShowOnlyLinkComponent");
SliderComponent_1 = require("../UIComponent/SliderComponent");
SliderInsideComponent_1 = require("../UIComponent/SliderInsideComponent");
StaticJoyStickComponent_1 = require("../UIComponent/StaticJoyStickComponent");
TeachScrollMoveComponent_1 = require("../UIComponent/TeachScrollMoveComponent");
TermExplanationComponent_1 = require("../UIComponent/TermExplanationComponent");
TextInputComponent_1 = require("../UIComponent/TextInputComponent");
TextInputInsideComponent_1 = require("../UIComponent/TextInputInsideComponent");
WorldMapShowOnlyComponent_1 = require("../UIComponent/WorldMapShowOnlyComponent");
MultipleHotKeyItem_1 = require("./MultipleHotKeyItem");
SingleHotKeyItem_1 = require("./SingleHotKeyItem");
class HotKeyItemFactory
{
    static async CreateHotKeyItem(o, e, n)
    {
        switch (e)
        {
            case "SingleHotKey":
                return HotKeyItemFactory.Bqe(o, SingleHotKeyItem_1.SingleHotKeyItem, n);
            case "MultipleHotKey":
                return HotKeyItemFactory.Bqe(o, MultipleHotKeyItem_1.MultipleHotKeyItem, n);
            default:
                return void(Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10, "导航快捷键的参数配置错误!", ["Mode", e], ["index", n]))
        }
    }
    static async Bqe(o, e, n)
    {
        e = new e;
        return await e.CreateThenShowByActorAsync(o, n), e
    }
    static async CreateHotKeyComponent(o, e, n)
    {
        var t = ConfigManager_1.ConfigManager.UiNavigationConfig.GetHotKeyMapConfig(e);
        if (t)
        {
            var a = this.Aqo.get(t.Type);
            if (a) return (a = this.Pqo(a, e)).SetHotKeyFunctionType(t.Type), await a.CreateThenShowByActorAsync(o);
            a.SetHotKeyType(n), a.InitHotKeyLogicMode(), a;
            Log_1.Log.CheckError() && Log_1.Log.Error("UiNavigation", 10, "热键组件类型不存在!代码未进行注册", ["type", t.Type])
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("UiNavigation", 10, "导航组中单个配置找不到", ["hotKeyMapId", e])
    }
    static Pqo(o, e)
    {
        return new o(e)
    }
}(exports.HotKeyItemFactory = HotKeyItemFactory).Aqo = new Map([["MarkBookNext", MarkBookComponent_1.MarkBookNextComponent], ["MarkBookPrev", MarkBookComponent_1.MarkBookPrevComponent], ["NavigationNext", NavigationGroupComponent_1.NavigationGroupNextComponent], ["NavigationUpNext", NavigationGroupComponent_1.NavigationGroupUpNextComponent], ["NavigationDownNext", NavigationGroupComponent_1.NavigationGroupDownNextComponent], ["NavigationLeftNext", NavigationGroupComponent_1.NavigationGroupLeftNextComponent], ["NavigationPrev", NavigationGroupComponent_1.NavigationGroupPrevComponent], ["NavigationRightPrev", NavigationGroupComponent_1.NavigationGroupRightPrevComponent], ["NavigationRightPrevLink", NavigationGroupComponent_1.NavigationGroupRightPrevLinkComponent], ["NavigationInside", NavigationGroupComponent_1.NavigationGroupInsideComponent], ["Back", BackComponent_1.BackComponent], ["Interact", InteractComponent_1.InteractComponent], ["ClickButton", ClickBtnComponent_1.ClickBtnComponent], ["ClickButtonInScroll", ClickBtnInScrollComponent_1.ClickBtnInScrollComponent], ["ClickButtonInside", ClickBtnInsideComponent_1.ClickBtnInsideComponent], ["ScrollBar", ScrollBarComponent_1.ScrollBarComponent], ["ScrollBarInside", ScrollBarInsideComponent_1.ScrollBarInsideComponent], ["ScrollSwitch", ScrollSwitchComponent_1.ScrollSwitchComponent], ["HorizontalScrollBar", ScrollBarComponent_1.HorizontalScrollBarComponent], ["VerticalScrollBar", ScrollBarComponent_1.VerticalScrollBarComponent], ["InteractRelease", InteractReleaseComponent_1.InteractReleaseComponent], ["InteractReleaseWithoutInterrupt", InteractReleaseComponent_1.InteractReleaseWithoutInterruptComponent], ["ClickButtonRelease", ClickBtnReleaseComponent_1.ClickBtnReleaseComponent], ["ClickButtonInScrollRelease", ClickBtnInScrollReleaseComponent_1.ClickBtnInScrollReleaseComponent], ["ClickButtonInsideRelease", ClickBtnInsideReleaseComponent_1.ClickBtnInsideReleaseComponent], ["MarkBookNextRelease", MarkBookComponent_1.MarkBookNextReleaseComponent], ["MarkBookPrevRelease", MarkBookComponent_1.MarkBookPrevReleaseComponent], ["LongPress", LongPressComponent_1.LongPressComponent], ["LongPressInside", LongPressInsideComponent_1.LongPressInsideComponent], ["InteractWheel", InteractWheelComponent_1.InteractWheelComponent], ["SliderIncrease", SliderComponent_1.SliderIncreaseComponent], ["SliderReduce", SliderComponent_1.SliderReduceComponent], ["SliderIncreaseInside", SliderInsideComponent_1.SliderIncreaseInsideComponent], ["SliderReduceInside", SliderInsideComponent_1.SliderReduceInsideComponent], ["SliderIncreaseReverse", SliderComponent_1.SliderIncreaseReverseComponent], ["SliderReduceReverse", SliderComponent_1.SliderReduceReverseComponent], ["LongTimeToTrigger", LongTimeToTriggerComponent_1.LongTimeToTriggerComponent], ["LongTimeToTriggerInScroll", LongTimeToTriggerComponent_1.LongTimeToTriggerInScrollComponent], ["TextInput", TextInputComponent_1.TextInputComponent], ["TextInputInside", TextInputInsideComponent_1.TextInputInsideComponent], ["DraggablePrev", DraggableComponent_1.DraggablePrevComponent], ["DraggableNext", DraggableComponent_1.DraggableNextComponent], ["DraggablePrevInside", DraggableInsideComponent_1.DraggablePrevInsideComponent], ["DraggableNextInside", DraggableInsideComponent_1.DraggableNextInsideComponent], ["StaticJoyStickLeft", StaticJoyStickComponent_1.StaticJoyStickLeftComponent], ["StaticJoyStickRight", StaticJoyStickComponent_1.StaticJoyStickRightComponent], ["Mask", MaskComponent_1.MaskComponent], ["ShowOnly";
ShowOnlyComponent_1.ShowOnlyComponent], ["WorldMapShowOnly", WorldMapShowOnlyComponent_1.WorldMapShowOnlyComponent], ["ShowOnlyLink";
ShowOnlyLinkComponent_1.ShowOnlyLinkComponent], ["FollowItem", FollowItemComponent_1.FollowItemComponent], ["BagTagNavigationNext", BagTagNavigationNextComponent_1.BagTagNavigationNextComponent], ["CommonConsumeNavigationNext", CommonConsumeNavigationNext_1.CommonConsumeNavigationNext], ["NavigationNextLatest", NavigationNextLatest_1.NavigationNextLatest], ["CommonConsumeNavigationInsideNext", CommonConsumeNavigationInsideNext_1.CommonConsumeNavigationInsideNext], ["BattleViewCamera", BattleViewCameraComponent_1.BattleViewCameraComponent], ["RouletteNavigation", RouletteNavigationComponent_1.RouletteNavigationComponent], ["SettingSliderIncreaseInside";
SliderInsideComponent_1.SettingSliderIncreaseInsideComponent], ["SettingSliderReduceInside";
SliderInsideComponent_1.SettingSliderReduceInsideComponent], ["SettingSliderIncreaseReverseInside";
SliderInsideComponent_1.SettingSliderIncreaseReverseInsideComponent], ["SettingSliderReduceReverseInside";
SliderInsideComponent_1.SettingSliderReduceReverseInsideComponent], ["SettingSliderIncrease";
SliderComponent_1.SettingSliderIncreaseComponent], ["SettingSliderReduce";
SliderComponent_1.SettingSliderReduceComponent], ["SettingSliderIncreaseReverse";
SliderComponent_1.SettingSliderIncreaseReverseComponent], ["SettingSliderReduceReverse";
SliderComponent_1.SettingSliderReduceReverseComponent], ["RewardTake", RewardTakeComponent_1.RewardTakeComponent], ["CommonFilterReset", CommonFilterResetComponent_1.CommonFilterResetComponent], ["MapCheck", MapInteractComponent_1.MapCheckComponent], ["MapFocusPlayer", MapInteractComponent_1.MapFocusPlayerComponent], ["MapMoveForward", MapInteractComponent_1.MapMoveForwardComponent], ["MapMoveRight", MapInteractComponent_1.MapMoveRightComponent], ["MapZoom", MapInteractComponent_1.MapZoomComponent], ["RoleLookUp", RoleInteractComponent_1.RoleLookUpComponent], ["RoleTurn", RoleInteractComponent_1.RoleTurnComponent], ["RoleZoom", RoleInteractComponent_1.RoleZoomComponent], ["RoleReset", RoleInteractComponent_1.RoleResetComponent], ["GamepadMoveForward", GamepadInteractComponent_1.GamepadMoveForwardComponent], ["GamepadMoveRight", GamepadInteractComponent_1.GamepadMoveRightComponent], ["GamepadCheck", GamepadInteractComponent_1.GamepadCheckComponent], ["GamepadCheckDrag", GamepadInteractComponent_1.GamepadCheckDragComponent], ["GamepadWheel", GamepadInteractComponent_1.GamepadWheelComponent], ["GamepadClick", GamepadInteractComponent_1.GamepadClickComponent], ["PlotMoveForward", PlotInteractComponent_1.PlotMoveForwardComponent], ["PlotMoveRight", PlotInteractComponent_1.PlotMoveRightComponent], ["PlotZoom", PlotInteractComponent_1.PlotZoomComponent], ["PlotNextPage", PlotInteractComponent_1.PlotNextPageComponent], ["OpenRouletteSetView", OpenRouletteSetViewComponent_1.OpenRouletteSetViewComponent], ["RouletteSwitchToggle", RouletteSwitchToggleComponent_1.RouletteSwitchToggleComponent], ["PhotographSetVisible", PhotographSetVisibleComponent_1.PhotographSetVisibleComponent], ["PhotoMenu", PhotoMenuComponent_1.PhotoMenuComponent], ["SelectPhotoStickerItem", SelectPhotoStickerItemComponent_1.SelectPhotoStickerItemComponent], ["DeselectPhotoStickerItem", DeselectPhotoStickerItemComponent_1.DeselectPhotoStickerItemComponent], ["PhotoStickerItemScaleIncrease", PhotoStickerItemScaleComponent_1.PhotoStickerItemScaleIncreaseComponent], ["PhotoStickerItemScaleReduce", PhotoStickerItemScaleComponent_1.PhotoStickerItemScaleReduceComponent], ["MapTravelTaskNavigationNext", MapTravelTaskNavigationNextComponent_1.MapTravelTaskNavigationNextComponent], ["ShipTowerSwitchRightTeam", ShipTowerSwitchRightTeamComponent_1.ShipTowerSwitchRightTeamComponent], ["ShipTowerAutoLeftTeam", ShipTowerAutoLeftTeamComponent_1.ShipTowerAutoLeftTeamComponent], ["OpenTermExplanationView", TermExplanationComponent_1.TermExplanationComponent], ["MapRogueQuicklyMove", MapRogueQuicklyMoveComponent_1.MapRogueQuicklyMoveComponent], ["MapDragForward", MapDragComponent_1.MapDragForwardComponent], ["MapDragRight", MapDragComponent_1.MapDragRightComponent], ["DangoLevelUp", InstanceDungeonWorldClickComponent_1.InstanceDungeonWorldClickComponent], ["DangoShop", InstanceDungeonWorldClickComponent_1.InstanceDungeonWorldClickComponent], ["PhantomArenaBattleCardTips", PhantomArenaBattleCardTipsComponent_1.PhantomArenaBattleCardTipsComponent], ["PhantomArenaBattleCardCancel", PhantomArenaBattleCardCancelComponent_1.PhantomArenaBattleCardCancelComponent], ["PhantomArenaBattleCardSelect", PhantomArenaBattleCardSelectComponent_1.PhantomArenaBattleCardSelectComponent], ["PhantomArenaBattleLayoutHoist", PhantomArenaBattleLayoutHoistComponent_1.PhantomArenaBattleLayoutHoistComponent], ["PhantomArenaBattleCardRecycle", PhantomArenaBattleCardRecycleComponent_1.PhantomArenaBattleCardRecycleComponent], ["PhantomArenaCardInfo", PhantomArenaCardInfoComponent_1.PhantomArenaCardInfoComponent], ["PhantomArenaBattleNavigationNext", PhantomArenaBattleNavigationNextComponent_1.PhantomArenaBattleNavigationNextComponent], ["PhonePetInteract", PhonePetInteractComponent_1.PhonePetInteractComponent], ["SeekTraceMoveUp", SeekTraceInteractComponent_1.SeekTraceMoveUpComponent], ["SeekTraceMoveDown", SeekTraceInteractComponent_1.SeekTraceMoveDownComponent], ["SeekTraceMoveLeft", SeekTraceInteractComponent_1.SeekTraceMoveLeftComponent], ["SeekTraceMoveRight", SeekTraceInteractComponent_1.SeekTraceMoveRightComponent], ["SeekTraceSelectItem", SeekTraceInteractComponent_1.SeekTraceSelectItemComponent], ["SeekTraceResetItem", SeekTraceInteractComponent_1.SeekTraceResetItemComponent], ["HonamiStoryMoveLeft", HonamiStoryMoveLeftComponent_1.HonamiStoryMoveLeftComponent], ["HonamiStoryMoveRight", HonamiStoryMoveRightComponent_1.HonamiStoryMoveRightComponent], ["HonamiStoryPickUpDown", HonamiStoryPickUpDownComponent_1.HonamiStoryPickUpDownComponent], ["HonamiStoryQuickEquip", HonamiStoryQuickEquipOnComponent_1.HonamiStoryQuickEquipOnComponent], ["HonamiStoryQuickEquipOff", HonamiStoryQuickEquipOffComponent_1.HonamiStoryQuickEquipOffComponent], ["HonamiStoryDiscard", HonamiStoryDiscardComponent_1.HonamiStoryDiscardComponent], ["HonamiStoryLock", HonamiStoryLockComponent_1.HonamiStoryLockComponent], ["HonamiStoryCancel", HonamiStoryCancelComponent_1.HonamiStoryCancelComponent], ["HonamiStoryLook", HonamiStroyLookComponent_1.HonamiStoryLookComponent], ["HonamiStoryCollect", HonamiStoryCollectComponent_1.HonamiStoryCollectComponent], ["HonamiStorySell", HonamiStorySellComponent_1.HonamiStorySellComponent], ["HonamiStoryCancelShowOnly", HonamiStoryCancelShowOnlyComponent_1.HonamiStoryCancelShowOnlyComponent], ["TeachScrollMove", TeachScrollMoveComponent_1.TeachScrollMoveComponent], ["CloseButton", CloseBtnComponent_1.CloseBtnComponent], ["KujiLongTimeToTrigger", KujiLongTimeToTriggerComponent_1.KujiLongTimeToTriggerComponent], ["AutoPilotRideShareBtn", AutoPilotRideShareBtnComponent_1.AutoPilotRideShareBtnComponent], ["MotorMusicSortDragCancel", MotorMusicSortCancelComponent_1.MotorMusicSortDragCancelComponent], ["FormationChoseRole", FormationChoseRoleComponent_1.FormationChoseRoleComponent], ["FormationCancelChoseRole", FormationCancelChoseRoleComponent_1.FormationCancelChoseRoleComponent], ["FormationEditSort", FormationEditSortComponent_1.FormationEditSortComponent], ["FormationEditSortMove", FormationEditSortComponent_1.FormationEditSortMoveComponent], ["FormationEditSortConfirm", FormationEditSortComponent_1.FormationEditSortConfirmComponent], ["FormationEditSortCancel", FormationEditSortComponent_1.FormationEditSortCancelComponent], ["ProjectionPhotoItemDragCancel", ProjectionPhotoItemDragCancelComponent_1.ProjectionPhotoItemDragCancelComponent], ["DangobrawlJumpBackpack", DangobrawlJumpBackpackComponent_1.DangobrawlJumpBackpackComponent], ["DangobrawlJumpShop", DangobrawlJumpShopComponent_1.DangobrawlJumpShopComponent], ["DangobrawlJumpBench", DangobrawlJumpBenchComponent_1.DangobrawlJumpBenchComponent], ["DangobrawlJumpQucikCombine", DangobrawlJumpQucikCombineComponent_1.DangobrawlJumpQucikCombineComponent], ["DangobrawlMoveRotate", DangobrawlMoveRotateComponent_1.DangobrawlMoveRotateComponent], ["DangobrawlLockShopGoods", DangobrawlLockShopGoodsComponent_1.DangobrawlLockShopGoodsComponent], ["DangobrawlOpenCombineTips", DangobrawlOpenCombineTipsComponent_1.DangobrawlOpenCombineTipsComponent], ["DangobrawlCancel", DangobrawlCancelComponent_1.DangobrawlCancelComponent], ["DangobrawlReplace", DangobrawlReplaceComponent_1.DangobrawlReplaceComponent], ["DangobrawlStartFight", DangobrawlStartFightComponent_1.DangobrawlStartFightComponent], ["DangobrawlOpenItemTips", DangobrawlOpenItemTipsComponent_1.DangobrawlOpenItemTipsComponent], ["MatchThreeSwapPiece", MatchThreeSwapPieceComponent_1.MatchThreeSwapPieceComponent], ["ZitherHighPitch", ZitherHighPitchComponent_1.ZitherHighPitchComponent], ["ZitherLowPitch", ZitherLowPitchComponent_1.ZitherLowPitchComponent], ["ZitherCameraZoom", ZitherCameraZoomComponent_1.ZitherCameraZoomComponent]]);
//# sourceMappingURL=HotKeyItemFactory.js.map
