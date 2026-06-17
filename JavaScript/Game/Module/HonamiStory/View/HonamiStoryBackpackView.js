"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryBackpackView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryUtil_1 = require("../HonamiStoryUtil"),
    HonamiStoryBackpackLogicController_1 = require("./Backpack/HonamiStoryBackpackLogicController"),
    HonamiStoryBackpackPanel_1 = require("./Backpack/HonamiStoryBackpackPanel"),
    HonamiStoryDiscardBackpackPanel_1 = require("./Backpack/HonamiStoryDiscardBackpackPanel"),
    HonamiStoryEquipBackpackPanel_1 = require("./Backpack/HonamiStoryEquipBackpackPanel"),
    HonamiStoryInteractController_1 = require("./Backpack/HonamiStoryInteractController"),
    HonamiStoryItemTipsAttrChange_1 = require("./Backpack/Item/HonamiStoryItemTipsAttrChange"),
    HonamiStoryItemTipsBase_1 = require("./Backpack/Item/HonamiStoryItemTipsBase"),
    HonamiStoryItemTipsDetail_1 = require("./Backpack/Item/HonamiStoryItemTipsDetail"),
    HonamiStoryItemTipsHotKey_1 = require("./Backpack/Item/HonamiStoryItemTipsHotKey"),
    HonamiStorySkillDescToggle_1 = require("./Backpack/Item/HonamiStorySkillDescToggle");
class HonamiStoryBackpackView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Rgd = void 0, this.HXl = void 0, this.mCd = void 0, this.fCd =
            new HonamiStoryInteractController_1.HonamiStoryInteractController, this.dhm =
            new HonamiStoryBackpackLogicController_1.HonamiStoryBackpackLogicController, this.lqe = void 0, this
            ._U1 = void 0, this.Zmm = void 0, this.P0m = void 0, this.Tkm = void 0, this.C1m = void 0, this
            .YTm = 0, this.p4m = void 0, this.lyt = () => {
                this.CloseMe()
            }, this.efm = (i, t) => {
                this.tfm(i, t)
            }, this.ifm = () => {
                this.rfm()
            }, this.A0m = (i, t) => {
                this.D0m(i, t)
            }, this.jbe = (i, t, e, a) => {
                this.rfm(), this.jt_(i, t, e, a)
            }, this.D1c = () => {
                this.C1m && this.C1m()
            }, this.Etl = (i, t) => {
                2 === i ? ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
                    .SwitchToKeyboardState() : 2 === t && ModelManager_1.ModelManager.HonamiStoryModel
                    .GetGamepadLogic()
                    .SwitchToGamepadState(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.D1c]
        ]
    }
    async OnBeforeStartAsync() {
        this.dhm.RegisterBackpackView(this), this.YTm = this.GetItem(1)
            .GetHeight(), ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogic(this.dhm), this.dhm
            .SetInteractController(this.fCd);
        var i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon(),
            t = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(4)), this.lqe.SetCloseCallBack(
                this.lyt), this.lqe.SetTitleByTextIdAndArgNew(i ? "HonamiStory_BackPack" :
                "HonamiStory_WareHouse"), this.lqe.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_BACKPACK)
            }), ModelManager_1.ModelManager.HonamiStoryModel.ActivityId),
            t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(t),
            e = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(!1)
            ?.GetPreGuideQuestFinishState() ?? !1,
            a = (this.Zmm = new HonamiStoryItemTipsDetail_1.HonamiStoryItemTipsDetail, this.P0m =
                new HonamiStoryItemTipsAttrChange_1.HonamiStoryItemTipsAttrChange, this.p4m =
                new HonamiStorySkillDescToggle_1.HonamiStorySkillDescToggle, ModelManager_1.ModelManager
                .HonamiStoryModel.GetGamepadLogic()
                .InitInteract(this.GetItem(2)), [this.lqe.SetTitleIconByResourceId(i ? "SP_TipsBtnBIcon1" :
                        "SP_TipsBtnBIcon2"), this.fCd.Init(this.GetItem(2)), this.$Xl(), this.wgd(), this.gCd(),
                    this.p4m.CreateThenShowByActorAsync(this.GetItem(7)
                        .GetOwner()), this.Zmm.CreateByResourceIdAsync("UiItem_TipHonamiStoryItemDetail", this
                        .GetItem(5)), this.P0m.CreateByResourceIdAsync("UiItem_TipHonamiStoryAttrChange", this
                        .GetItem(5))
                ]);
        HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView() || (this.Tkm = new HonamiStoryItemTipsHotKey_1
                .HonamiStoryItemTipsHotKey, a.push(this.Tkm.CreateByResourceIdAsync(
                    "UiItem_TipHonamiStoryHotKey", this.GetItem(5)))), e && (e = i ? t.InnerItemId : t
                .OutCoinItemId, a.push(this.lqe.SetCurrencyItemList([e]))), await Promise.all(a), this.Zmm
            .SetUiActive(!1), this.Tkm?.SetUiActive(!1), this.P0m.SetUiActive(!1), this.fCd
            .RegisterBackpackView(this), ModelManager_1.ModelManager.HonamiStoryModel.QuickAllRefresh(),
            ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .RegisterPanel(this.Rgd), ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .RegisterPanel(this.HXl), this.InitSequenceEvents()
    }
    OnStart() {
        this.rU1()
    }
    InitSequenceEvents() {
        this.UiViewSequence?.AddSequenceFinishEvent("Drag_Hide", () => {
            this.lqe.SetCloseBtnActive(!1)
        }), this.UiViewSequence?.AddSequenceFinishEvent("Drag_Show", () => {
            this.lqe.SetCloseBtnActive(!0)
        })
    }
    OnBeforeDestroy() {
        var i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? 2 : 1,
            i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(i, !0);
        i && i.ClearNewInBackpack(), ModelManager_1.ModelManager.HonamiStoryModel.SetGamepadLogic(void 0),
            ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogic(void 0)
    }
    async wgd() {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData();
        this.Rgd = new HonamiStoryEquipBackpackPanel_1.HonamiStoryEquipBackpackPanel, this.Rgd.ViewPanelHeight =
            this.YTm, this.Rgd.OnEnterGridCb = this.efm, this.Rgd.OnExitGridCb = this.ifm, this.Rgd
            .OnDownGridCb = this.ifm, this.Rgd.OnCheckAttrGridCb = this.A0m, this.Rgd.OnClickedGridCb = this
            .jbe, this.dhm.RegisterPanel(this.Rgd), this.fCd.RegisterPanel(this.Rgd), this.Rgd
            .RegisterDragController(this.fCd), await this.Rgd.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), await this.Rgd.Init(i)
    }
    async $Xl() {
        var i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? 2 : 1,
            t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(i);
        1 == i && t.RefreshOverflowCapacity(), this.HXl = new HonamiStoryBackpackPanel_1
            .HonamiStoryBackpackPanel, this.dhm.RegisterPanel(this.HXl), this.HXl.OnEnterGridCb = this.efm, this
            .HXl.OnExitGridCb = this.ifm, this.HXl.OnDownGridCb = this.ifm, this.HXl.OnCheckAttrGridCb = this
            .A0m, this.HXl.OnClickedGridCb = this.jbe, this.fCd.RegisterPanel(this.HXl), this.HXl
            .RegisterDragController(this.fCd), await this.HXl.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), await this.HXl.Init(t)
    }
    async gCd() {
        this.mCd = new HonamiStoryDiscardBackpackPanel_1.HonamiStoryDiscardBackpackPanel, this.fCd
            .RegisterPanel(this.mCd), this.mCd.RegisterDragController(this.fCd), await this.mCd
            .CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())
    }
    async rU1() {
        this._U1 = new HonamiStoryItemTipsBase_1.HonamiStoryItemTipsBase;
        var i = HonamiStoryUtil_1.HonamiStoryUtil.CheckInHonamiStoryDungeon() ? 0 : 1;
        this._U1.SetTipsState(i), this._U1.SetMaskAttach(this.GetButton(6)), this.GetButton(6)
            ?.RootUIComp.SetUIActive(!1), this.C1m = this._U1.OnClickedMask, await this._U1
            .CreateByResourceIdAsync("UiItem_TipHonamiStoryItem", this.GetItem(5)), this._U1.SetEnable(!1), this
            .dhm.RegisterTipsItem(this._U1)
    }
    OnBeforeShow() {
        this.fCd.OnBeforeShow(), this.p4m?.RefreshState()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.Etl)
    }
    jt_(i, t, e, a) {
        var s;
        i && i.GetData() && (this.fCd.OnClickedItem(!0, i.GetData()
            .GetIncId(), i), s = i.GetData(), this._U1?.Refresh(s, a, s.GetPosition(), i.OnHideCallback,
            t, e))
    }
    ShowTipsHotKeyOnly(i) {
        ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic() && (this.Tkm?.GetRootItem()
            .SetUIParent(this.GetItem(5)), this.Tkm?.SetAutoLocation(i.GetRootItem()), this.Tkm
            ?.SetUiActive(!0))
    }
    HideAllTips() {
        this._U1?.SetTipsVisible(!1), this.Zmm.SetUiActive(!1), this.P0m.SetUiActive(!1), this.Tkm?.SetUiActive(
            !1)
    }
    tfm(i, t) {
        var e = ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState(),
            a = 4 === e,
            e = 1 === e || 2 === e,
            s = HonamiStoryUtil_1.HonamiStoryUtil.IsMobileView();
        ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .SetCurItem(i), !i || !i.GetData() || a || e || s || (a = i.GetData(), this.Zmm.Refresh(a, t), this
                .Tkm && Info_1.Info.IsInGamepad() && this.Zmm.AddHotKey(this.Tkm.GetRootItem()), this.Zmm
                .SetAutoLocation(i.GetRootItem()), this.Zmm.SetUiActive(!0))
    }
    rfm() {
        this.Zmm.SetUiActive(!1)
    }
    D0m(i, t) {
        this.Zmm.SetUiActive(!1), this.P0m.SetUiActive(!1), i && t.OperateData && 2 !== t.OperateData
            .GetItemType() && (i = i.GetData()) && (i = ModelManager_1.ModelManager.HonamiStoryModel
                .GetItemData(i.GetIncId())) !== (t = ModelManager_1.ModelManager.HonamiStoryModel.GetItemData(t
                .OperateData.GetIncId())) && (this.P0m.SetUiActive(!0), Info_1.Info.IsInGamepad() ? this.P0m
                .Refresh(i, t, () => {
                    this.P0m.GetRootItem()
                        .SetUIParent(this.fCd.GetDragTipsRoot()), this.Tkm && this.P0m.AddHotKey(this.Tkm
                            .GetRootItem())
                }) : this.P0m.Refresh(i, t, () => {
                    this.P0m.GetRootItem()
                        .SetUIParent(this.fCd.GetDragTipsRoot())
                }))
    }
    OnEnterGamepadMask() {
        this.UiViewSequence?.PlaySequence("Drag_Hide")
    }
    OnExitGamepadMask() {
        this.UiViewSequence?.PlaySequence("Drag_Show")
    }
    OnDragBegin() {
        this.UiViewSequence?.PlaySequence("Drag_Hide")
    }
    OnDragEnd() {
        this.UiViewSequence?.PlaySequence("Drag_Show"), this.Tkm?.SetUiActive(!1)
    }
    SetSellMode(i) {
        this.lqe?.SetCloseBtnActive(!i), this.lqe?.SetHelpBtnActive(!i), this.lqe?.SetHomeBtnShowState(!i), i &&
            this.rfm(), ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetLockUseDragState(i)
    }
    GetGuideUiItemAndUiItemForShowEx(i) {
        if (0 !== i.length) {
            var t = i[0];
            if ("RolePanel" === t || "Equips" === t || "AddBtn" === t || "UpdateBtn" === t || "Capybara" ===
                t || "SuitDesc" === t) return this.Rgd?.GetGuideUiItemAndUiItemForShowEx(i);
            if ("BtnSell" === t || "ToggleSelect" === t || "BtnReset" === t || "Item" === t) return this.HXl
                ?.GetGuideUiItemAndUiItemForShowEx(i);
            if ("SkillRoleText" === t) return this._U1?.GetGuideUiItemAndUiItemForShowEx(i);
            if ("Plugin" === t) {
                t = this.Rgd?.GetGuideUiItemAndUiItemForShowEx(i);
                if (t && 0 < t.length) return t;
                t = this.HXl?.GetGuideUiItemAndUiItemForShowEx(i);
                if (t && 0 < t.length) return t
            }
        }
    }
}
exports.HonamiStoryBackpackView = HonamiStoryBackpackView;
//# sourceMappingURL=HonamiStoryBackpackView.js.map
