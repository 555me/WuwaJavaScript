"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DANGO_BRAWL_ARCHIVE_HELPID = exports.DANGO_BRAWL_INVALID_ID = exports.AfterLeaveInstanceDungeonOpenViewParam = exports.EDangoBrawlViewName = exports.EDangoBrawlFightState = exports.ECombineLineShowReason = exports.EDangoBrawlOptionType = exports.EPlaceResult = exports.EInputPlatform = exports.ERestoreZone = exports.EBagOpKind = exports.EDangoBrawlModifyType = exports.EDangoBrawlItemQuality = exports.EDangoBrawlHandBookItemType = exports.EDangoBrawlLevelState = exports.EDangoBrawlLevelMode = exports.EDangoBrawlLevelBgStyle = exports.EDangoBrawlRoleSpineAnim = exports.EDangoBrawlTipsOperationMode = exports.EDangoBrawlShopEvtHyperLinkType = exports.EDangoBrawlItemTipsFrom = exports.EDragTargetKind = exports.EDragSourceKind = exports.EDangoBrawlFsmState = exports.DangoBrawlItemUIEffectData = exports.EDangoBrawlUIEffectSource = exports.EDangoBrawlUIItemAnimType = exports.EDangoBrawlItemType = exports.EDangoBrawlOutIconScale = exports.EDangoBrawlTemplateType = exports.EItemVisualState = exports.EDangoBrawlGridEquipState = exports.EDangoBrawlGridState = exports.EDangoBrawlRotate = exports.EDangoBrawlTextKey = exports.DangoBrawlAudioEvent = exports.DangoBrawlSeqKey = exports.DangoBrawlConst = exports.BuffVisualDelta = exports.DangoBrawlRetryCountInfo = exports.DangoBrawlDamageEvent = exports.DangoBrawlBattleLogInfo = exports.BuffInfo = exports.DangoBrawlBattleAction = void 0;
class DangoBrawlBattleAction
{
    constructor()
    {
        this.TimeMs = 0;
        this.ActionGroupUid = 0;
        this.SkillCast = void 0;
        this.FatigueDamage = void 0;
        this.BuffChange = void 0;
        this.BuffRemove = void 0;
        this.AttrChange = void 0;
        this.Death = void 0;
        this.BuffTick = void 0;
        this.Heal = void 0;
        this.ReflectDamage = void 0;
        this.WeaponStop = void 0;
        this.ShieldAdd = void 0;
        this.Lifesteal = void 0;
        this.EffectShow = void 0;
        this.InitWeaponCd = void 0
    }
}
exports.DangoBrawlBattleAction = DangoBrawlBattleAction;
class BuffInfo
{
    constructor()
    {
        this.BuffUId = 0;
        this.SourceFighterUId = 0;
        this.TargetFighterUId = 0;
        this.BuffConfigId = 0;
        this.Stack = 0;
        this.RemainingMs = 0;
        this.SourceItemUId = 0
    }
    CopyFromChangeInfo(a)
    {
        this.BuffUId = a.Uuu;
        this.SourceFighterUId = a.sC1;
        this.TargetFighterUId = a.Rz0;
        this.BuffConfigId = a.wz0;
        this.Stack = a.bz0;
        this.RemainingMs = a.Pz0;
        this.SourceItemUId = a.qAy
    }
}
exports.BuffInfo = BuffInfo;
class DangoBrawlBattleLogInfo
{
    constructor()
    {
        this.ItemUId = 0;
        this.ConfigId = 0;
        this.Value = 0;
        this.DamagePercent = 0;
        this.Source = void 0;
        this.IsHeal = !1
    }
}
exports.DangoBrawlBattleLogInfo = DangoBrawlBattleLogInfo;
class DangoBrawlDamageEvent
{
    constructor()
    {
        this.Source = void 0;
        this.SourceConfigId = 0;
        this.SourceFighterUid = 0;
        this.TargetFighterUid = 0;
        this.Value = 0;
        this.IsCrit = !1;
        this.ShowType = 0;
        this.SourceItemUid = 0
    }
}
exports.DangoBrawlDamageEvent = DangoBrawlDamageEvent;
class DangoBrawlRetryCountInfo
{
    constructor(a; e = !1)
    {
        this.HasRetry = !1;
        this.NeedAnim = !1;
        this.HasRetry = a;
        this.NeedAnim = e
    }
}
exports.DangoBrawlRetryCountInfo = DangoBrawlRetryCountInfo;
class BuffVisualDelta
{
    constructor()
    {
        this.Op = 0;
        this.SourceFighterUId = 0;
        this.TargetFighterUId = 0;
        this.BuffUId = 0;
        this.BuffConfigId = 0;
        this.OldStack = 0;
        this.NewStack = 0;
        this.OldRemainingMs = 0;
        this.NewRemainingMs = 0;
        this.SourceItemUId = 0
    }
}
exports.BuffVisualDelta = BuffVisualDelta;
class DangoBrawlConst
{}(exports.DangoBrawlConst = DangoBrawlConst).DefaultGridWeight = 6;
DangoBrawlConst.DefaultGridHeight = 8;
DangoBrawlConst.GridSize = 136;
DangoBrawlConst.BenchRotateRowThreshold = 3;
DangoBrawlConst.UnvalidId = -1;
DangoBrawlConst.ReflectLogConfigId = -1001;
DangoBrawlConst.LifestealLogConfigId = -1002;
DangoBrawlConst.DangoBrawlRotateAngle = [0, -90, -180, -270];
DangoBrawlConst.ShopTalkBubbleDurationMs = 5e3;
DangoBrawlConst.TipsHoverHideDelayMs = 50;
DangoBrawlConst.HpAddTipsValTweenDuring = .35;
DangoBrawlConst.CoinTweenDuring = .3;
DangoBrawlConst.SellFlyDurationDrag = .5;
DangoBrawlConst.SellFlyDurationButton = 1.3;
DangoBrawlConst.ShopStateGiveCoinDuration = 1.3;
DangoBrawlConst.CombineSubFlyDuration = .5;
DangoBrawlConst.EventChooseFlyDuration = .5;
DangoBrawlConst.ShopRefreshCd = .5;
DangoBrawlConst.FxScalePerCell = .5;
DangoBrawlConst.CombineGuideLineMinLength = 60;
DangoBrawlConst.CombineGuideLineMaxLength = 136;
DangoBrawlConst.ArchiveHelpId = 678;
DangoBrawlConst.GeneralHelpId = 652;
DangoBrawlConst.HandBookHelpId = 682;
DangoBrawlConst.DangoBrawlRoundMaxTime = 60;
DangoBrawlConst.DangoBrawlPlayRateList = [1, 1.5, 2];
DangoBrawlConst.BuffDetailFloorColor = "AAFF93";
DangoBrawlConst.DeBuffDetailFloorColor = "FF8888";
DangoBrawlConst.BuffDetailFloorOutlineColor = "1F313B";
DangoBrawlConst.DeBuffDetailFloorOutlineColor = "391A1A";
DangoBrawlConst.StepTime = 2;
DangoBrawlConst.MinEventCount = 1;
class DangoBrawlSeqKey
{}(exports.DangoBrawlSeqKey = DangoBrawlSeqKey).ShopItemRefresh = "Refresh";
DangoBrawlSeqKey.ShopItemLock = "Lock";
DangoBrawlSeqKey.ItemGrab = "Grab";
DangoBrawlSeqKey.ItemDrop = "Drop";
DangoBrawlSeqKey.ItemPutIn = "PutIn";
DangoBrawlSeqKey.ItemUnSelect = "Unselected";
DangoBrawlSeqKey.BackpackMainHpStart = "HpStart";
DangoBrawlSeqKey.BackpackBubbleIn = "BubbleIn";
DangoBrawlSeqKey.BackpackBubbleOut = "BubbleOut";
DangoBrawlSeqKey.BackpackOverweightIn = "OverweightIn";
DangoBrawlSeqKey.BackpackOverweightOut = "OverweightOut";
DangoBrawlSeqKey.BaqckpackMatching = "Matching";
DangoBrawlSeqKey.BaqckpackReturn = "Return";
DangoBrawlSeqKey.BackpackGrabsellin = "Grabsellin";
DangoBrawlSeqKey.BackpackGrabsellOut = "GrabsellOut";
DangoBrawlSeqKey.BackpackBagLayerIn = "BagLayerIn";
DangoBrawlSeqKey.BackpackBagLayerOut = "BagLayerOut";
DangoBrawlSeqKey.BackpackALayerIn = "ALayerIn";
DangoBrawlSeqKey.BackpackALayerOut = "ALayerOut";
DangoBrawlSeqKey.BackpackBLayerIn = "BLayerIn";
DangoBrawlSeqKey.BackpackBLayerOut = "BLayerOut";
DangoBrawlSeqKey.BackpackBLayerIn02 = "BLayerIn02";
DangoBrawlSeqKey.BackpackBLayerOut02 = "BLayerOut02";
DangoBrawlSeqKey.BackpackShopSell = "ShopSell";
DangoBrawlSeqKey.BackpackButtonSell = "Sell";
DangoBrawlSeqKey.BackpackCombinA = "Acomp";
DangoBrawlSeqKey.BackpackCombinB = "Bcomp";
DangoBrawlSeqKey.BackpackCombinBtnStart = "Start";
DangoBrawlSeqKey.BackpackCombinFinish = "CompNew";
DangoBrawlSeqKey.BackpackCombinFinishRG = "CompNewRG";
DangoBrawlSeqKey.BackpackAchievenmentTips = "Start";
DangoBrawlSeqKey.BackpackChooseStartA = "StartA";
DangoBrawlSeqKey.BackpackChooseStartB = "StartB";
DangoBrawlSeqKey.BackpackChooseChooseB = "ChooseB";
DangoBrawlSeqKey.BackpackCostUp = "WeightUp";
DangoBrawlSeqKey.BackpackGlodDown = "GlodDown";
DangoBrawlSeqKey.BackpackStarActive = "Activate";
DangoBrawlSeqKey.BackpackBenchItemReturn = "BgReturn";
DangoBrawlSeqKey.BackpackHeartUp = "HeartUp";
DangoBrawlSeqKey.BackpackItemActive = "Activate";
DangoBrawlSeqKey.BackpackCombineItemStart = "Start";
DangoBrawlSeqKey.BackpackOptionUsable = "Usable";
DangoBrawlSeqKey.BackpackOptionUnusable = "Unusable";
DangoBrawlSeqKey.BackpackItemFloatIn = "FloatIn";
DangoBrawlSeqKey.BackpackItemFloatOut = "FloatOut";
DangoBrawlSeqKey.BackpackGiveCoin = "GiveCoin";
DangoBrawlSeqKey.BackpackShopIn = "ShopIn";
DangoBrawlSeqKey.BackpackShopOut = "ShopOut";
DangoBrawlSeqKey.BackpackEventGL = "EventGL";
DangoBrawlSeqKey.BackpackEventGR = "EventGR";
DangoBrawlSeqKey.BackpackTipsIn = "TipsIn";
DangoBrawlSeqKey.BackpackTipsOut = "TipsOut";
class DangoBrawlAudioEvent
{}(exports.DangoBrawlAudioEvent = DangoBrawlAudioEvent).BackpackItemRotate = "play_ui_tuanzi37_return";
DangoBrawlAudioEvent.BackpackShopItemUnlock = "play_ui_tuanzi37_button_unlock";
DangoBrawlAudioEvent.BattleBgm = "play_music_ui_3_7_tuanzi_battle";
class EDangoBrawlTextKey
{}
var EDangoBrawlRotate, EDangoBrawlGridState, EDangoBrawlGridEquipState, EItemVisualState, EDangoBrawlTemplateType, EDangoBrawlOutIconScale, EDangoBrawlItemType, EDangoBrawlUIItemAnimType, EDangoBrawlUIEffectSource, EDangoBrawlFsmState, EDragSourceKind, EDragTargetKind, EDangoBrawlItemTipsFrom, EDangoBrawlShopEvtHyperLinkType, EDangoBrawlTipsOperationMode, EDangoBrawlLevelBgStyle, EDangoBrawlLevelMode, EDangoBrawlLevelState, EDangoBrawlHandBookItemType, EDangoBrawlItemQuality, EDangoBrawlModifyType, EBagOpKind, ERestoreZone, EInputPlatform, EPlaceResult, EDangoBrawlOptionType, ECombineLineShowReason, EDangoBrawlFightState, EDangoBrawlViewName;
(exports.EDangoBrawlTextKey = EDangoBrawlTextKey).LevelUnlockAdventure = "DangoBrawlGeneral_1001";
EDangoBrawlTextKey.LevelModeNormal = "DangoBrawlGeneral_1002";
EDangoBrawlTextKey.LevelModeAdventure = "DangoBrawlGeneral_1003";
EDangoBrawlTextKey.ItemTipsDamage = "DangoBrawlGeneral_1004";
EDangoBrawlTextKey.ItemTipsCd = "DangoBrawlGeneral_1005";
EDangoBrawlTextKey.ItemTipsCost = "DangoBrawlGeneral_1006";
EDangoBrawlTextKey.ItemTipsGeneral = "DangoBrawlGeneral_1007";
EDangoBrawlTextKey.BuffNormal = "DangoBrawlGeneral_1009";
EDangoBrawlTextKey.DeBuffNormal = "DangoBrawlGeneral_1010";
EDangoBrawlTextKey.ActShopLimitBuy = "DangoBrawlGeneral_1011";
EDangoBrawlTextKey.ActShopNumFormat = "DangoBrawlGeneral_Shop";
EDangoBrawlTextKey.HandBookTotalGet = "DangoBrawlGeneral_1014";
EDangoBrawlTextKey.CombineIntoSelfTitleQuick = "DangoBrawlGeneral_1015";
EDangoBrawlTextKey.CombineIntoSelfTitle = "DangoBrawlGeneral_1027";
EDangoBrawlTextKey.CombineSelfIntoOtherTitle = "DangoBrawlGeneral_1016";
EDangoBrawlTextKey.LevelDetailRetryCount = "DangoBrawlGeneral_1017";
EDangoBrawlTextKey.RoundSettleRound = "DangoBrawlGeneral_1018";
EDangoBrawlTextKey.RoundSettleAddRound = "DangoBrawlGeneral_1019";
EDangoBrawlTextKey.WeightTipsKey = "DangoBrawlGeneral_1020";
EDangoBrawlTextKey.WeightTipsDesc = "DangoBrawlGeneral_1021";
EDangoBrawlTextKey.UniqueWeaponTipsKey = "DangoBrawlGeneral_1022";
EDangoBrawlTextKey.UniqueWeaponTipsDesc = "DangoBrawlGeneral_1023";
EDangoBrawlTextKey.LevelModeNormalTitle = "DangoBrawlGeneral_1024";
EDangoBrawlTextKey.LevelModeAdventureTitle = "DangoBrawlGeneral_1025";
EDangoBrawlTextKey.FirstCombineTipsTitle = "DangoBrawlGeneral_1026";
EDangoBrawlTextKey.BackpackRoleOccupationTitle = "DangoBrawlGeneral_1030";
EDangoBrawlTextKey.RoleBagCost = "DangoBrawlGeneral_CharCost";
EDangoBrawlTextKey.SettleBack = "DangoBrawlBattleUIText_032";
EDangoBrawlTextKey.SettleNextLevel = "DangoBrawlBattleUIText_033";
EDangoBrawlTextKey.SettleGoAdventure = "DangoBrawlBattleUIText_034";
EDangoBrawlTextKey.BuffDetailTitle = "DangoBrawlBattleUIText_035";
EDangoBrawlTextKey.ShopTitle = "DangoBrawlBattleUIText_037";
EDangoBrawlTextKey.ConfirmBoxTitle = "ConfirmBox_538_Title";
EDangoBrawlTextKey.ShopRoundRules = "DangoBrawlBattleUIText_039";
EDangoBrawlTextKey.ItemTipsCd2Second = "DangoBrawlBattleUIText_040";
EDangoBrawlTextKey.SettleTitle = "DangoBrawlBattleUIText_042";
EDangoBrawlTextKey.ShopDisCountRateTitle = "DangoBrawlBattleUIText_043";
EDangoBrawlTextKey.ShopQuality1Title = "DangoBrawlBattleUIText_044";
EDangoBrawlTextKey.ShopQuality2Title = "DangoBrawlBattleUIText_045";
EDangoBrawlTextKey.ShopQuality3Title = "DangoBrawlBattleUIText_046";
EDangoBrawlTextKey.ShopQuality4Title = "DangoBrawlBattleUIText_047";
EDangoBrawlTextKey.ShopQuality5Title = "DangoBrawlBattleUIText_048";
EDangoBrawlTextKey.ShopRuleTitle = "DangoBrawlBattleUIText_050";
EDangoBrawlTextKey.ShopDisCountRate = "DangoBrawlBattleUIText_051";
EDangoBrawlTextKey.LevelDetailWinConditionTitle = "DangoBrawlBattleUIText_052";
EDangoBrawlTextKey.LevelDetailRetryCountTitle = "DangoBrawlBattleUIText_053";
EDangoBrawlTextKey.RoundSettleAddRoundNum = "DangoBrawlBattleUIText_054";
EDangoBrawlTextKey.RoundSettleNormalEnterNextRound = "DangoBrawlBattleUIText_059";
EDangoBrawlTextKey.RoundSettleAdditionalEnterNextRound = "DangoBrawlBattleUIText_060";
EDangoBrawlTextKey.RoundSettleFinalExit = "DangoBrawlBattleUIText_061";
EDangoBrawlTextKey.BackpackViewHp = "DangoBrawlBattleUIText_030";
EDangoBrawlTextKey.BackpackViewHpAdd = "DangoBrawlBattleUIText_002";
EDangoBrawlTextKey.OnlyCombineOneSpeWeapon = "DangoBrawlTips008";
EDangoBrawlTextKey.BackpackViewEnterLayer = "DangoBrawlTips009";
EDangoBrawlTextKey.BackpackViewSellTxt01 = "DangoBrawlBattleUIText_056";
EDangoBrawlTextKey.BackpackViewSellTxt02 = "PrefabTextItem_2211927649_Text";
EDangoBrawlTextKey.BackpackViewCantSellText = "DangoBrawlBattleUIText_055",
    function (a)
    {
        a[a.Direction0 = 0] = "Direction0";
        a[a.Direction90 = 1] = "Direction90";
        a[a.Direction180 = 2] = "Direction180";
        a[a.Direction270 = 3] = "Direction270"
    }(EDangoBrawlRotate = exports.EDangoBrawlRotate || (exports.EDangoBrawlRotate = {})),
    function (a)
    {
        a[a.Default = 0] = "Default";
        a[a.Success = 1] = "Success";
        a[a.Fail = 2] = "Fail"
    }(EDangoBrawlGridState = exports.EDangoBrawlGridState || (exports.EDangoBrawlGridState = {})),
    function (a)
    {
        a[a.Empty = 0] = "Empty";
        a[a.Bag = 2] = "Bag";
        a[a.BagItem = 4] = "BagItem"
    }(EDangoBrawlGridEquipState = exports.EDangoBrawlGridEquipState || (exports.EDangoBrawlGridEquipState = {})),
    function (a)
    {
        a[a.None = 0] = "None";
        a[a.Selected = 1] = "Selected";
        a[a.Floating = 2] = "Floating";
        a[a.InLayerMode = 4] = "InLayerMode";
        a[a.DragOther = 8] = "DragOther";
        a[a.Dragging = 16] = "Dragging";
        a[a.Hovered = 32] = "Hovered"
    }(EItemVisualState = exports.EItemVisualState || (exports.EItemVisualState = {})),
    function (a)
    {
        a[a.Bag = 0] = "Bag";
        a[a.Item = 1] = "Item"
    }(EDangoBrawlTemplateType = exports.EDangoBrawlTemplateType || (exports.EDangoBrawlTemplateType = {})),
    function (a)
    {
        a[a.None = 0] = "None";
        a[a.Backpack = 1] = "Backpack";
        a[a.Shop = 2] = "Shop";
        a[a.Occupation = 3] = "Occupation";
        a[a.Role = 4] = "Role";
        a[a.Battle = 5] = "Battle";
        a[a.RoleDetail = 6] = "RoleDetail"
    }(EDangoBrawlOutIconScale = exports.EDangoBrawlOutIconScale || (exports.EDangoBrawlOutIconScale = {})),
    function (a)
    {
        a[a.Bag = 1] = "Bag";
        a[a.Weapon = 2] = "Weapon";
        a[a.Trinket = 3] = "Trinket";
        a[a.Relic = 4] = "Relic";
        a[a.Other = 5] = "Other"
    }(EDangoBrawlItemType = exports.EDangoBrawlItemType || (exports.EDangoBrawlItemType = {})),
    function (a)
    {
        a[a.Weapon = 0] = "Weapon";
        a[a.Buff = 1] = "Buff";
        a[a.Grayable = 2] = "Grayable";
        a[a.Direct = 3] = "Direct"
    }(EDangoBrawlUIItemAnimType = exports.EDangoBrawlUIItemAnimType || (exports.EDangoBrawlUIItemAnimType = {})),
    function (a)
    {
        a[a.Skill = 0] = "Skill";
        a[a.BuffChange = 1] = "BuffChange";
        a[a.BuffTick = 2] = "BuffTick";
        a[a.EffectShow = 3] = "EffectShow"
    }(EDangoBrawlUIEffectSource = exports.EDangoBrawlUIEffectSource || (exports.EDangoBrawlUIEffectSource = {}));
class DangoBrawlItemUIEffectData
{
    constructor()
    {
        this.ItemUId = 0;
        this.IsTriggerLimit = !1
    }
}
exports.DangoBrawlItemUIEffectData = DangoBrawlItemUIEffectData,
    function (a)
    {
        a[a.None = 0] = "None";
        a[a.GameStart = 1] = "GameStart";
        a[a.ShopState = 2] = "ShopState";
        a[a.TrashTalkState = 3] = "TrashTalkState";
        a[a.LoadingBattle = 4] = "LoadingBattle";
        a[a.FightingState = 5] = "FightingState";
        a[a.RoundSettle = 6] = "RoundSettle";
        a[a.FinalSettle = 7] = "FinalSettle";
        a[a.GameExit = 8] = "GameExit"
    }(EDangoBrawlFsmState = exports.EDangoBrawlFsmState || (exports.EDangoBrawlFsmState = {})),
    function (a)
    {
        a[a.Shop = 0] = "Shop";
        a[a.Bag = 1] = "Bag";
        a[a.Bench = 2] = "Bench"
    }(EDragSourceKind = exports.EDragSourceKind || (exports.EDragSourceKind = {})),
    function (a)
    {
        a[a.Shop = 0] = "Shop";
        a[a.Bag = 1] = "Bag";
        a[a.Bench = 2] = "Bench"
    }(EDragTargetKind = exports.EDragTargetKind || (exports.EDragTargetKind = {})),
    function (a)
    {
        a[a.Shop = 1] = "Shop";
        a[a.Bag = 2] = "Bag";
        a[a.Bench = 3] = "Bench";
        a[a.Battle = 4] = "Battle";
        a[a.Fixed = 5] = "Fixed"
    }(EDangoBrawlItemTipsFrom = exports.EDangoBrawlItemTipsFrom || (exports.EDangoBrawlItemTipsFrom = {})),
    function (a)
    {
        a[a.Term = 0] = "Term";
        a[a.ItemTips = 1] = "ItemTips"
    }(EDangoBrawlShopEvtHyperLinkType = exports.EDangoBrawlShopEvtHyperLinkType || (exports.EDangoBrawlShopEvtHyperLinkType = {})),
    function (a)
    {
        a[a.None = 0] = "None";
        a[a.Selected = 1] = "Selected";
        a[a.Hover = 2] = "Hover"
    }(EDangoBrawlTipsOperationMode = exports.EDangoBrawlTipsOperationMode || (exports.EDangoBrawlTipsOperationMode = {}));
class EDangoBrawlRoleSpineAnim
{}(exports.EDangoBrawlRoleSpineAnim = EDangoBrawlRoleSpineAnim).FightIdleLeft = "Idle_Fight";
EDangoBrawlRoleSpineAnim.AngryLeft = "shengqi_L_start";
EDangoBrawlRoleSpineAnim.AngryLeftLoop = "shengqi_L";
EDangoBrawlRoleSpineAnim.AngryRight = "shengqi_R_start";
EDangoBrawlRoleSpineAnim.AngryRightLoop = "shengqi_R",
    function (a)
    {
        a[a.Easy = 1] = "Easy";
        a[a.Normal = 2] = "Normal";
        a[a.Adventure = 3] = "Adventure"
    }(EDangoBrawlLevelBgStyle = exports.EDangoBrawlLevelBgStyle || (exports.EDangoBrawlLevelBgStyle = {})),
    function (a)
    {
        a[a.Normal = 1] = "Normal";
        a[a.Adventure = 2] = "Adventure"
    }(EDangoBrawlLevelMode = exports.EDangoBrawlLevelMode || (exports.EDangoBrawlLevelMode = {})),
    function (a)
    {
        a[a.Locked = 0] = "Locked";
        a[a.Unlocked = 1] = "Unlocked";
        a[a.Passed = 2] = "Passed"
    }(EDangoBrawlLevelState = exports.EDangoBrawlLevelState || (exports.EDangoBrawlLevelState = {})),
    function (a)
    {
        a[a.All = 0] = "All";
        a[a.Bag = 1] = "Bag";
        a[a.Weapon = 2] = "Weapon";
        a[a.Decorate = 3] = "Decorate";
        a[a.Gem = 4] = "Gem";
        a[a.Others = 5] = "Others"
    }(EDangoBrawlHandBookItemType = exports.EDangoBrawlHandBookItemType || (exports.EDangoBrawlHandBookItemType = {})),
    function (a)
    {
        a[a.White = 1] = "White";
        a[a.Green = 2] = "Green";
        a[a.Blue = 3] = "Blue";
        a[a.Purple = 4] = "Purple";
        a[a.Orange = 5] = "Orange";
        a[a.Red = 6] = "Red"
    }(EDangoBrawlItemQuality = exports.EDangoBrawlItemQuality || (exports.EDangoBrawlItemQuality = {})),
    function (a)
    {
        a[a.Add = 0] = "Add";
        a[a.Remove = 1] = "Remove";
        a[a.Modify = 2] = "Modify"
    }(EDangoBrawlModifyType = exports.EDangoBrawlModifyType || (exports.EDangoBrawlModifyType = {})),
    function (a)
    {
        a[a.BagToBag = 0] = "BagToBag";
        a[a.BagToBench = 1] = "BagToBench";
        a[a.BenchToBag = 2] = "BenchToBag";
        a[a.BenchToBench = 3] = "BenchToBench"
    }(EBagOpKind = exports.EBagOpKind || (exports.EBagOpKind = {})),
    function (a)
    {
        a[a.Bag = 0] = "Bag";
        a[a.Bench = 1] = "Bench"
    }(ERestoreZone = exports.ERestoreZone || (exports.ERestoreZone = {})),
    function (a)
    {
        a[a.Mobile = 0] = "Mobile";
        a[a.Pc = 1] = "Pc";
        a[a.Gamepad = 2] = "Gamepad"
    }(EInputPlatform = exports.EInputPlatform || (exports.EInputPlatform = {})),
    function (a)
    {
        a[a.Success = 0] = "Success";
        a[a.Holding = 1] = "Holding";
        a[a.Reject = 2] = "Reject"
    }(EPlaceResult = exports.EPlaceResult || (exports.EPlaceResult = {})),
    function (a)
    {
        a[a.Revoke = 0] = "Revoke";
        a[a.Sell = 1] = "Sell";
        a[a.Rotate = 2] = "Rotate";
        a[a.Confim = 3] = "Confim"
    }(EDangoBrawlOptionType = exports.EDangoBrawlOptionType || (exports.EDangoBrawlOptionType = {})),
    function (a)
    {
        a[a.None = 0] = "None";
        a[a.Hover = 1] = "Hover";
        a[a.Drag = 2] = "Drag";
        a[a.Holding = 4] = "Holding";
        a[a.Partner = 8] = "Partner";
        a[a.Always = 16] = "Always"
    }(ECombineLineShowReason = exports.ECombineLineShowReason || (exports.ECombineLineShowReason = {})),
    function (a)
    {
        a[a.Default = 0] = "Default";
        a[a.Matching = 1] = "Matching";
        a[a.Enter = 2] = "Enter"
    }(EDangoBrawlFightState = exports.EDangoBrawlFightState || (exports.EDangoBrawlFightState = {})),
    function (a)
    {
        a[a.Null = 0] = "Null";
        a[a.MainView = 1] = "MainView";
        a[a.LevelView = 2] = "LevelView";
        a[a.RoleSelectView = 3] = "RoleSelectView"
    }(EDangoBrawlViewName = exports.EDangoBrawlViewName || (exports.EDangoBrawlViewName = {}));
class AfterLeaveInstanceDungeonOpenViewParam
{
    constructor()
    {
        this.OpenViewName = EDangoBrawlViewName.Null;
        this.IsNormalMode = !0;
        this.LevelId = 0
    }
}
exports.AfterLeaveInstanceDungeonOpenViewParam = AfterLeaveInstanceDungeonOpenViewParam;
exports.DANGO_BRAWL_INVALID_ID = DangoBrawlConst.UnvalidId;
exports.DANGO_BRAWL_ARCHIVE_HELPID = DangoBrawlConst.ArchiveHelpId;
//# sourceMappingURL=DangoBrawlDefine.js.map
