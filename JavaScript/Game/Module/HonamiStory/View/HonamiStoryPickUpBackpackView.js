"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryPickUpBackpackView = void 0;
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
class HonamiStoryPickUpBackpackView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Rgd = void 0, this.HXl = void 0, this.CCd = void 0, this.mCd = void 0, this
            .fCd = new HonamiStoryInteractController_1.HonamiStoryInteractController, this.dhm =
            new HonamiStoryBackpackLogicController_1.HonamiStoryBackpackLogicController, this.lqe = void 0, this
            ._U1 = void 0, this.Zmm = void 0, this.P0m = void 0, this.Tkm = void 0, this.p4m = void 0, this
            .YTm = 0, this.C1m = void 0, this.lyt = () => {
                this.CloseMe()
            }, this.efm = (i, t) => {
                this.tfm(i, t)
            }, this.ifm = () => {
                this.rfm()
            }, this.A0m = (i, t) => {
                this.D0m(i, t)
            }, this.jbe = (i, t, e, s) => {
                this.rfm(), this.jt_(i, t, e, s)
            }, this.D1c = () => {
                this.C1m && this.C1m()
            }, this.Etl = (i, t) => {
                2 === i ? ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
                    .SwitchToKeyboardState() : 2 === t && ModelManager_1.ModelManager.HonamiStoryModel
                    .GetGamepadLogic()
                    .SwitchToGamepadState(!0)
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
            [7, UE.UIItem],
            [8, UE.UIItem]
        ], this.BtnBindInfo = [
            [6, this.D1c]
        ]
    }
    async OnBeforeStartAsync() {
        this.YTm = this.GetItem(1)
            .GetHeight(), ModelManager_1.ModelManager.HonamiStoryModel.SetBackpackLogic(this.dhm), this.dhm
            .SetInteractController(this.fCd), this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(
                4)), this.lqe.SetCloseCallBack(this.lyt), this.lqe.SetHelpCallBack(() => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_BACKPACK)
            });
        var i = ModelManager_1.ModelManager.HonamiStoryModel.ActivityId,
            i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(i);
        this.Zmm = new HonamiStoryItemTipsDetail_1.HonamiStoryItemTipsDetail, this.Tkm =
            new HonamiStoryItemTipsHotKey_1.HonamiStoryItemTipsHotKey, this.P0m =
            new HonamiStoryItemTipsAttrChange_1.HonamiStoryItemTipsAttrChange, this.p4m =
            new HonamiStorySkillDescToggle_1.HonamiStorySkillDescToggle, ModelManager_1.ModelManager
            .HonamiStoryModel.GetGamepadLogic()
            .InitInteract(this.GetItem(3)), await Promise.all([this.lqe.SetCurrencyItemList([i.InnerItemId]),
                this.fCd.Init(this.GetItem(3)), this.$Xl(), this.wgd(), this.pCd(), this.gCd(), this.p4m
                .CreateThenShowByActorAsync(this.GetItem(7)
                    .GetOwner()), this.Zmm.CreateByResourceIdAsync("UiItem_TipHonamiStoryItemDetail", this
                    .GetItem(5)), this.Tkm.CreateByResourceIdAsync("UiItem_TipHonamiStoryHotKey", this
                    .GetItem(5)), this.P0m.CreateByResourceIdAsync("UiItem_TipHonamiStoryAttrChange", this
                    .GetItem(5))
            ]), this.dhm.RegisterBackpackView(void 0), this.fCd.RegisterPickUpView(this), this.Zmm.SetUiActive(!
                1), this.Tkm.SetUiActive(!1), this.P0m.SetUiActive(!1), ModelManager_1.ModelManager
            .HonamiStoryModel.QuickAllRefresh(), ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .RegisterPanel(this.Rgd), ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .RegisterPanel(this.HXl), ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic()
            .RegisterPanel(this.CCd), this.InitSequenceEvents()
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
        ModelManager_1.ModelManager.HonamiStoryModel.SetGamepadLogic(void 0), ModelManager_1.ModelManager
            .HonamiStoryModel.SetBackpackLogic(void 0)
    }
    async wgd() {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerBackpackData();
        this.Rgd = new HonamiStoryEquipBackpackPanel_1.HonamiStoryEquipBackpackPanel, this.Rgd.OnEnterGridCb =
            this.efm, this.Rgd.ViewPanelHeight = this.YTm, this.Rgd.OnExitGridCb = this.ifm, this.Rgd
            .OnDownGridCb = this.ifm, this.Rgd.OnCheckAttrGridCb = this.A0m, this.Rgd.OnClickedGridCb = this
            .jbe, this.fCd.RegisterPanel(this.Rgd), this.dhm.RegisterPanel(this.Rgd), this.Rgd
            .RegisterDragController(this.fCd), await this.Rgd.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), await this.Rgd.Init(i)
    }
    async $Xl() {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(2);
        this.HXl = new HonamiStoryBackpackPanel_1.HonamiStoryBackpackPanel, this.HXl.OnEnterGridCb = this.efm,
            this.HXl.OnExitGridCb = this.ifm, this.HXl.OnDownGridCb = this.ifm, this.HXl.OnClickedGridCb = this
            .jbe, this.fCd.RegisterPanel(this.HXl), this.dhm.RegisterPanel(this.HXl), this.HXl
            .RegisterDragController(this.fCd), await this.HXl.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner()), await this.HXl.Init(i)
    }
    async gCd() {
        this.mCd = new HonamiStoryDiscardBackpackPanel_1.HonamiStoryDiscardBackpackPanel, this.fCd
            .RegisterPanel(this.mCd), this.mCd.RegisterDragController(this.fCd), await this.mCd
            .CreateThenShowByActorAsync(this.GetItem(8)
                .GetOwner())
    }
    async rU1() {
        this._U1 = new HonamiStoryItemTipsBase_1.HonamiStoryItemTipsBase, this._U1.SetTipsState(0), this._U1
            .SetMaskAttach(this.GetButton(6)), this.GetButton(6)
            ?.RootUIComp.SetUIActive(!1), this.C1m = this._U1.OnClickedMask, await this._U1
            .CreateByResourceIdAsync("UiItem_TipHonamiStoryItem", this.GetItem(5)), this._U1.SetEnable(!1), this
            .dhm.RegisterTipsItem(this._U1)
    }
    async pCd() {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(3);
        this.CCd = new HonamiStoryBackpackPanel_1.HonamiStoryBackpackPanel, this.CCd.OnEnterGridCb = this.efm,
            this.CCd.OnExitGridCb = this.ifm, this.CCd.OnDownGridCb = this.ifm, this.CCd.OnClickedGridCb = this
            .jbe, this.fCd.RegisterPanel(this.CCd), this.dhm.RegisterPanel(this.CCd), this.CCd
            .RegisterDragController(this.fCd), await this.CCd.CreateThenShowByActorAsync(this.GetItem(2)
                .GetOwner()), await this.CCd.Init(i)
    }
    jt_(i, t, e, s) {
        var a;
        i && i.GetData() && (this.fCd.OnClickedItem(!0, i.GetData()
            .GetIncId(), i), a = i.GetData(), this._U1?.Refresh(a, s, a.GetPosition(), i.OnHideCallback,
            t, e))
    }
    ShowTipsHotKeyOnly(i) {
        ModelManager_1.ModelManager.HonamiStoryModel.GetGamepadLogic() && (this.Tkm.GetRootItem()
            .SetUIParent(this.GetItem(5)), this.Tkm.SetAutoLocation(i.GetRootItem()), this.Tkm.SetUiActive(!
                0))
    }
    HideAllTips() {
        this._U1?.SetUiActive(!1), this.Zmm.SetUiActive(!1), this.P0m.SetUiActive(!1), this.Tkm.SetUiActive(!1)
    }
    tfm(i, t) {
        var e = 4 === ModelManager_1.ModelManager.HonamiStoryModel.GetBackpackLogicState(),
            s = this._U1.GetActive();
        i && i.GetData() && !e && !s && (e = i.GetData(), ModelManager_1.ModelManager.HonamiStoryModel
            .GetGamepadLogic()
            .SetCurItem(i), this.Zmm.Refresh(e, t), Info_1.Info.IsInGamepad() && this.Zmm.AddHotKey(this.Tkm
                .GetRootItem()), this.Zmm.SetAutoLocation(i.GetRootItem()), this.Zmm.SetUiActive(!0))
    }
    rfm() {
        this.Zmm.SetUiActive(!1)
    }
    D0m(i, t) {
        this.Zmm.SetUiActive(!1), this.P0m.SetUiActive(!1), i && t.OperateData && 2 !== t.OperateData
            .GetItemType() && (i = i.GetData()) && (i = ModelManager_1.ModelManager.HonamiStoryModel
                .GetItemData(i.GetIncId()), t = ModelManager_1.ModelManager.HonamiStoryModel.GetItemData(t
                    .OperateData.GetIncId()), i) && (this.P0m.SetUiActive(!0), Info_1.Info.IsInGamepad() ? this
                .P0m.Refresh(i, t, () => {
                    this.P0m.GetRootItem()
                        .SetUIParent(this.fCd.GetDragTipsRoot()), this.P0m.AddHotKey(this.Tkm.GetRootItem())
                }) : this.P0m.Refresh(i, t, () => {
                    this.P0m.GetRootItem()
                        .SetUIParent(this.fCd.GetDragTipsRoot())
                }))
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
    GetGuideUiItemAndUiItemForShowEx(i) {
        var t;
        if (0 !== i.length) return "RolePanel" === (t = i[0]) || "Equips" === t || "AddBtn" === t ||
            "UpdateBtn" === t ? this.Rgd?.GetGuideUiItemAndUiItemForShowEx(i) : "BtnSell" === t ||
            "ToggleSelect" === t || "BtnReset" === t ? this.HXl?.GetGuideUiItemAndUiItemForShowEx(i) :
            void 0
    }
}
exports.HonamiStoryPickUpBackpackView = HonamiStoryPickUpBackpackView;
//# sourceMappingURL=HonamiStoryPickUpBackpackView.js.map
