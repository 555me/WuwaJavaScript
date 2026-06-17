"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryItemTipsBase = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Vector_1 = require("../../../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../../../Common/PublicUtil"),
    GlobalData_1 = require("../../../../../GlobalData"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewSequence_1 = require("../../../../../Ui/Base/UiViewSequence"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    HonamiStoryController_1 = require("../../../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../../../HonamiStoryDefine"),
    HonamiStoryItemTipsSideButton_1 = require("./HonamiStoryItemTipsSideButton"),
    HonamiStoryTipsPropertyItem_1 = require("./HonamiStoryTipsPropertyItem"),
    RIGHT_OFFSET = 60,
    PROPERTY_MAX_COUNT = 3,
    BUFF_MAX_COUNT = 1;
class HonamiStoryItemTipsBase extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ActivityOpen = !1, this.SideButtonWidth = 0, this.PropertyLayout = void 0,
            this.SkillLayout = void 0, this.MaskButton = void 0, this.TipsState = 0, this.ConfirmQuick = void 0,
            this.ConfirmRight = void 0, this.ItemData = void 0, this.BackpackType = 0, this.BottomOffset = 200,
            this.CurrentPos = -1, this.ButtonRightA = void 0, this.ButtonRightB = void 0, this.ButtonLeftA =
            void 0, this.ButtonLeftB = void 0, this.SideButtonActive = !1, this.OnHideCb = void 0, this
            .GridLoc = void 0, this.GridSize = void 0, this.UpdateHeight = 0, this.yvm = void 0, this.cUu =
        () => {
                const t = this.ItemData.IsLock();
                var i = HonamiStoryDefine_1.HonamiBackpackTypeMap.get(this.BackpackType);
                HonamiStoryController_1.HonamiStoryController.RequestHonamiStoryLockItem(this.ItemData
                    .GetIncId(), i, !t)
                    .then(i => {
                        i = i !== t ? 0 : 1;
                        this.GetExtendToggle(6)
                            ?.SetToggleState(i), this.ItemData?.SetIsLock(!t), ModelManager_1.ModelManager
                            .HonamiStoryModel.GetBackpackLogic()
                            ?.RefreshItemLockState(this.ItemData, this.BackpackType)
                    })
            }, this.OnClickedMask = () => {
                ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(0), this.SetTipsVisible(!1)
            }, this.vId = () => new HonamiStoryTipsPropertyItem_1.HonamiStoryTipsPropertyItem, this.yId = () =>
            new HonamiStoryTipsPropertyItem_1.HonamiStoryTipsTextItem, this.vHd = () => {
                if (3 === this.BackpackType) {
                    var i = 0 === this.TipsState ? 2 : 1;
                    if (!ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(this.ItemData, 4, i))
                        return void ControllerHolder_1.ControllerHolder.ScrollingTipsController
                            .ShowTipsByTextId("HonamiStory_NoEnoughSpace")
                } else if (1 !== this.BackpackType && 0 !== this.BackpackType || 1 !== this.ItemData
                    .GetItemType()) 2 === this.BackpackType && ModelManager_1.ModelManager.HonamiStoryModel
                    .QuickPickUpFromPickUpBox(this.ItemData, this.CurrentPos);
                else if (!ModelManager_1.ModelManager.HonamiStoryModel.QuickEquipFromBackpack(this.ItemData,
                        this.CurrentPos)) return void ScrollingTipsController_1.ScrollingTipsController
                    .ShowTipsByTextId("HonamiStory_ShowTips_CantQuickEquip");
                this.SetTipsVisible(!1), ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(0)
            }, this.iGu = () => {
                var i;
                0 === this.TipsState ? this.OnDiscardItem() : 1 === this.TipsState && (i = 0 === this
                    .BackpackType ? 1 : 4, ModelManager_1.ModelManager.HonamiStoryModel.SellSingleItem(this
                        .ItemData, i)
                    .then(i => {
                        i && (this.SetTipsVisible(!1), ModelManager_1.ModelManager.HonamiStoryModel
                            .SetBackpackLogicState(0))
                    }))
            }, this.yHd = () => {
                var i = 3 === this.BackpackType ? 4 : 3,
                    t = 0 === this.TipsState ? 2 : 1;
                ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(this.ItemData, i, t) && (this
                    .SetTipsVisible(!1), ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogicState(
                        0))
            }, this.SHd = () => {
                var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic(),
                    t = HonamiStoryDefine_1.HonamiBackpackTypeMap.get(this.BackpackType);
                i?.SetLogicState(3, this.ItemData, t), this.SetTipsVisible(!1)
            }, this.lTm = () => {
                this.SetEnable(!0)
            }, this._Tm = () => {
                this.SetEnable(!1)
            }, this.OnLayoutUpdate = () => {
                var i = this.RootItem.GetHeight();
                i !== this.UpdateHeight && (this.UpdateHeight = i, this.SetAutoLocation(this.GridLoc, this
                    .GridSize))
            }, this.C4m = i => {
                var t;
                this.ItemData && 2 !== this.ItemData.GetItemType() && (t = this.ItemData) && (t = t
                    .GetBuffTempIdList(), this.SkillLayout?.RefreshByDataDirectlySync(t))
            }, this.Etl = (i, t) => {
                this._df()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UIText],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIVerticalLayout],
            [10, UE.UIItem],
            [11, UE.UIVerticalLayout],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UITexture],
            [23, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIText]
        ], this.BtnBindInfo = [
            [6, this.cUu]
        ]
    }
    OnBeforeCreateImplement() {
        this.yvm = new UiViewSequence_1.UiBehaviorLevelSequence(this), this.AddUiBehavior(this.yvm), this.yvm
            .AddSequenceFinishEvent("Close", this._Tm), this.yvm.AddSequenceStartEvent("Start", this.lTm)
    }
    async OnBeforeStartAsync() {
        var i = [],
            i = (this.ActivityOpen = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(!1)
                ?.GetPreGuideQuestFinishState() ?? !1, this.InitButtonState(), this.ButtonRightA =
                new HonamiStoryItemTipsSideButton_1.HonamiStoryItemTipsSideButton, this.ButtonRightA
                .OnClickedCb = this.SHd, i.push(this.ButtonRightA.CreateThenShowByActorAsync(this.GetItem(17)
                    .GetOwner())), this.ButtonRightB = new HonamiStoryItemTipsSideButton_1
                .HonamiStoryItemTipsSideButton, this.ButtonRightB.OnClickedCb = this.yHd, i.push(this
                    .ButtonRightB.CreateThenShowByActorAsync(this.GetItem(18)
                        .GetOwner())), this.ButtonLeftA = new HonamiStoryItemTipsSideButton_1
                .HonamiStoryItemTipsSideButton, this.ButtonLeftA.OnClickedCb = this.SHd, i.push(this.ButtonLeftA
                    .CreateThenShowByActorAsync(this.GetItem(20)
                        .GetOwner())), this.ButtonLeftB = new HonamiStoryItemTipsSideButton_1
                .HonamiStoryItemTipsSideButton, this.ButtonLeftB.OnClickedCb = this.yHd, i.push(this.ButtonLeftB
                    .CreateThenShowByActorAsync(this.GetItem(21)
                        .GetOwner())), this.PropertyLayout = new GenericLayout_1.GenericLayout(this
                    .GetVerticalLayout(9), this.vId), i.push(this.PropertyLayout.LoadGrid(PROPERTY_MAX_COUNT)),
                this.SkillLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(11), this.yId), i
                .push(this.SkillLayout.LoadGrid(BUFF_MAX_COUNT)), await Promise.all(i), this.PropertyLayout
                .BindLateUpdate(this.OnLayoutUpdate), this.SkillLayout.BindLateUpdate(this.OnLayoutUpdate),
                0 === this.TipsState),
            t = i ? "SP_TipsBtnBIcon1" : "SP_TipsBtnBIcon2",
            t = (this.ButtonRightB.SetSpriteByResourceId(t), this.ButtonLeftB.SetSpriteByResourceId(t), i ?
                "HonamiStory_Tips_Backpack" : "HonamiStory_Tips_Inventory"),
            i = (this.ButtonRightB.SetLocalTextNew(t), this.ButtonLeftB.SetLocalTextNew(t), this.ButtonLeftA
                .SetSpriteByResourceId("SP_TipsBtnBIcon3"), this.ButtonRightA.SetSpriteByResourceId(
                    "SP_TipsBtnBIcon3"), this.ButtonLeftA.SetLocalTextNew("HonamiStory_Tips_Instead"), this
                .ButtonRightA.SetLocalTextNew("HonamiStory_Tips_Instead"), ModelManager_1.ModelManager
                .HonamiStoryModel.GetActivityData(!1)
                ?.GetPreGuideQuestFinishState());
        this.GetTexture(4)
            ?.SetUIActive(!0 === i), this.GetText(5)
            ?.SetUIActive(!0 === i), i && (t = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()
                .Id, i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(t), this
                .SetItemIcon(this.GetTexture(4), i.OutCoinItemId))
    }
    OnStart() {
        this.SideButtonWidth = this.GetItem(19)
            ?.Width ?? 0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnHonamiStorySkillDescModeChange, this.C4m), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.InputControllerMainTypeChange, this.Etl)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHonamiStorySkillDescModeChange, this.C4m),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl),
            this.ButtonRightA = void 0, this.ButtonLeftA = void 0, this.ButtonLeftB = void 0, this
            .ButtonRightB = void 0
    }
    InitButtonState() {
        this.ConfirmQuick = new ButtonItem_1.ButtonItem(this.GetItem(15)), this.ConfirmQuick.SetFunction(this
                .vHd), this.ConfirmQuick.SetLocalTextNew("HonamiStory_Tips_QuickEquipped"), this.ConfirmRight =
            new ButtonItem_1.ButtonItem(this.GetItem(14)), this.ConfirmRight.SetFunction(this.iGu);
        var i = 0 === this.TipsState ? "HonamiStory_Tips_Drop" : "HonamiStory_Tips_Sell";
        this.ConfirmRight.SetLocalTextNew(i)
    }
    RefreshButton(i, t) {
        var s;
        this.GetExtendToggle(6)
            ?.RootUIComp.SetUIActive(2 !== t), 2 !== t && (s = i.IsLock() ? 0 : 1, this.GetExtendToggle(6)
                ?.SetToggleState(s)), this.RefreshConfirmButton(i, t), this.RefreshSideButton(i, t)
    }
    RefreshConfirmButton(t, s) {
        if (2 === this.TipsState) this.ConfirmRight?.SetUiActive(!1), this.ConfirmQuick?.SetUiActive(!1), this
            .GetItem(23)
            ?.SetUIActive(!1);
        else {
            let i = !0;
            var e, t = t.GetItemType();
            this.ConfirmQuick?.SetUiActive(e = 1 === t || 2 === s), 2 === s ? (this.ConfirmRight?.SetUiActive(!
                    1), i = !1, this.ConfirmQuick?.SetLocalTextNew("HonamiStory_Tips_QuickPickUp")) : (1 !==
                    s && 0 !== s || 1 !== t ? 3 === s && this.ConfirmQuick?.SetLocalTextNew(
                        "HonamiStory_Tips_QuickUnload") : this.ConfirmQuick?.SetLocalTextNew(
                        "HonamiStory_Tips_QuickEquipped"), i = 0 === this.TipsState || this.ActivityOpen, this
                    .ConfirmRight?.SetUiActive(i)), this.GetItem(23)
                ?.SetUIActive(i || e)
        }
    }
    RefreshSideButton(i, t) {
        i = 1 === i.GetItemType() && 3 !== t, this.ButtonLeftA.SetUiActive(i), this.ButtonRightA.SetUiActive(i),
            t = 1 !== t && 0 !== t;
        this.ButtonLeftB.SetUiActive(t), this.ButtonRightB.SetUiActive(t), this.SideButtonActive = t || i
    }
    Refresh(i, t, s, e, o, h) {
        var r = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic();
        if (i === this.ItemData) return this.ItemData = void 0, this.OnClickedMask(), !1;
        this.OnHideCb && this.OnHideCb(), this.GridLoc = o, this.GridSize = h, this.OnHideCb = e, this
            .SetTipsVisible(!0);
        o = 1 === i.GetItemType() ? 2 : 1, h = 1 === i.GetItemType() ? i : void 0, e = HonamiStoryDefine_1
            .HonamiBackpackTypeMap.get(t), r.SetLogicState(o, h, e), this.CurrentPos = s, this.ItemData = i,
            this.BackpackType = t, this.RefreshButton(i, t), this._df(), r = i.GetName(), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(0), r), o = i.GetDesc(), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                .GetText(13), o), this.GetItem(7)
            ?.SetUIActive(!1), h = 1 === i.GetItemType() ? "SP_TipsTypeIcon1" : "SP_TipsTypeIcon2", e =
            ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(h);
        this.SetSpriteByPath(e, this.GetSprite(2), !1);
        let n = PublicUtil_1.PublicUtil.GetConfigTextByKey(i.GetItemTypeText());
        Info_1.Info.IsBuildShipping || (n += " ID:" + i.GetItemId(), 1 === i.GetItemType() && (s = i, n +=
                ` Type:${i.GetSubType()} Power:` + s.GetBaseEnhance())), this.GetText(3)
            ?.SetText(n);
        t = this.GetTexture(22), this.SetItemIcon(t, i.GetItemId()), r = ConfigManager_1.ConfigManager
            .HonamiStoryConfig.GetHonamiStoryQuality(i.GetQuality()), this.SetSpriteByPath(r.Bg, this.GetSprite(
                1), !1), this.GetText(5)
            ?.SetText("" + i.GetSellPrice()), o = i.GetItemType();
        if (this.UpdateHeight = 0, 2 !== o) {
            h = i;
            if (!h) return Log_1.Log.CheckError() && Log_1.Log.Error("HonamiStory", 77,
                "SDC Data Transform Fail", ["Id", i.GetItemId()]), !1;
            var a = [];
            for (const _ of h.GetMainPropList()) a.push({
                PropId: _
            });
            e = h.GetBuffTempIdList();
            this.PropertyLayout?.RefreshByDataDirectlySync(a), this.SkillLayout?.RefreshByDataDirectlySync(e)
        } else this.PropertyLayout?.RefreshByDataDirectlySync([]), this.SkillLayout?.RefreshByDataDirectlySync(
        []);
        return !0
    }
    SetAutoLocation(i, t) {
        var s = this.RootItem.GetWidth(),
            e = this.RootItem.GetHeight(),
            o = this.RootItem.GetUIWorldPosition(),
            h = UE.WidgetLayoutLibrary.GetViewportSize(GlobalData_1.GlobalData.World),
            r = UE.WidgetLayoutLibrary.GetViewportScale(GlobalData_1.GlobalData.World),
            n = h.X / r / 2,
            h = h.Y / r / 2,
            r = i.X + t.X / 2,
            a = i.Y,
            _ = this.SideButtonActive ? this.SideButtonWidth : 0,
            l = Info_1.Info.IsMobileInputModel() ? 0 : RIGHT_OFFSET,
            _ = r + s + _ + l < n;
        let m = 0,
            u = 0;
        if (m = _ ? r + s / 2 + l : i.X - t.X / 2 - s / 2, u = 100 - h < a - e ? a + t.Y / 2 : -h + e + this
            .BottomOffset, Info_1.Info.IsInGamepad()) this.GetItem(19)
            ?.SetUIActive(!1), this.GetItem(16)
            ?.SetUIActive(!1);
        else if (Info_1.Info.IsMobileInputModel()) {
            let i = !1;
            this.SideButtonActive && ((i = 0 < r + s / 2 + this.SideButtonWidth) ? _ || (m -= this
                    .SideButtonWidth) : m += this.SideButtonWidth), this.GetItem(19)
                ?.SetUIActive(!i && this.SideButtonActive), this.GetItem(16)
                ?.SetUIActive(i && this.SideButtonActive)
        } else this.GetItem(19)
            ?.SetUIActive(!1), this.GetItem(16)
            ?.SetUIActive(this.SideButtonActive), !_ && this.SideButtonActive && (m -= this.SideButtonWidth);
        n = Vector_1.Vector.Create(m, o.Y, u)
            .ToUeVectorOld();
        this.RootItem.SetUIWorldLocation(n)
    }
    SetMaskAttach(i) {
        this.MaskButton = i
    }
    SetTipsVisible(i) {
        this.MaskButton.RootUIComp.SetUIActive(i), i ? this.yvm?.PlaySequence("Start") : this.yvm?.PlaySequence(
            "Close"), i || (this.ItemData = void 0, ModelManager_1.ModelManager.HonamiStoryModel
            .GetInteractController()
            .OnClickedItem(!1, -1, void 0), this.OnHideCb && this.OnHideCb(), this.OnHideCb = void 0)
    }
    SetItemDataOut(i) {
        this.ItemData = i
    }
    GetItemDataOut() {
        return this.ItemData
    }
    SetTipsState(i) {
        this.TipsState = i
    }
    SetBottomOffset(i) {
        this.BottomOffset = i
    }
    OnDiscardItem() {
        var i;
        this.ItemData.IsLock() ? (this.SetTipsVisible(!1), ControllerHolder_1.ControllerHolder
            .ScrollingTipsController.ShowTipsByTextId("HonamiStory_TryDiscardLockItem"), ModelManager_1
            .ModelManager.HonamiStoryModel.SetBackpackLogicState(0)) : (i = 1 === this.BackpackType ? 2 : 4,
            !ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogic()
            .IsBackpackView() ? ModelManager_1.ModelManager.HonamiStoryModel.SetItemIntoBag(this.ItemData,
                i, 3) && (this.SetTipsVisible(!1), ModelManager_1.ModelManager.HonamiStoryModel
                .SetBackpackLogicState(0)) : (HonamiStoryController_1.HonamiStoryController
                .RequestDiscardItem(this.ItemData, i), this.SetTipsVisible(!1), ModelManager_1.ModelManager
                .HonamiStoryModel.SetBackpackLogicState(0)))
    }
    _df() {
        if (Info_1.Info.IsInGamepad()) this.GetItem(24)
            ?.SetUIActive(!1);
        else {
            var t = 2 === this.ItemData.GetItemType(),
                s = void 0 === UiManager_1.UiManager.GetViewByName("HonamiStoryBackpackView");
            if ((0 === this.BackpackType || 1 === this.BackpackType && !s) && t) this.GetItem(24)
                ?.SetUIActive(!1);
            else {
                this.GetItem(24)
                    ?.SetUIActive(!0);
                let i = "";
                i = 3 === this.BackpackType ? "HonamiStory_DoubleClickTip_UnloadPlugin" : s ? 2 !== this
                    .BackpackType ? "HonamiStory_DoubleClickTip_Discard" : t ?
                    "HonamiStory_DoubleClickTip_Pick" : "HonamiStory_DoubleClickTip_PickPlugin" :
                    "HonamiStory_DoubleClickTip_Equip", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(25), i)
            }
        }
    }
    SetEnable(i) {
        this.SetUiActive(i), this.GetOriginalItem()
            ?.SetUIActive(i)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if ("SkillRoleText" === i[0]) return i = Number(i[1]), (i = (this.SkillLayout?.GetLayoutItemByIndex(i))
            ?.GetGuideUiItem("0")) ? [i, i] : void 0
    }
}
exports.HonamiStoryItemTipsBase = HonamiStoryItemTipsBase;
//# sourceMappingURL=HonamiStoryItemTipsBase.js.map
