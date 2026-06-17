"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueRoleStatePanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    SurvivorsRogueRoleInfoGrid_1 = require(
        "../../../SurvivorsRogue/RogueFlow/View/Components/SurvivorsRogueRoleInfoGrid"),
    SurvivorsRogueWeaponStateGrid_1 = require(
        "../../../SurvivorsRogue/RogueFlow/View/Components/SurvivorsRogueWeaponStateGrid"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LOW_HP_PERCENT = .2,
    DEAD_SEQUENCE_NAME = "Dead";
class SurvivorsRogueRoleStatePanel extends UiPanelBase_1.UiPanelBase {
    constructor(t = !0, e = !0) {
        super(), this.WJd = t, this.QJd = e, this.VNd = void 0, this.aKu = void 0, this.nKu = void 0, this.vKd =
            void 0, this.yKd = void 0, this.SKd = void 0, this.MKd = void 0, this.EKd = void 0, this.Mhm =
            void 0, this.Cmt = 0, this.dmt = new UE.Margin, this.snt = -1, this.j1t = 0, this.W1t = 0, this
            .IKd = -1, this.TKd = 0, this.cam = -1, this.bKd = void 0, this.RKd = !1, this.wKd = void 0, this
            .CAd = void 0, this.RoleGrid = void 0, this.O6u = () => {
                return new SurvivorsRogueWeaponStateGrid_1.SurvivorsRogueWeaponStateGrid
            }, this.jNd = () => {
                this.InitPlayerData()
            }, this.vAd = () => {
                this.RoleGrid.Refresh(ModelManager_1.ModelManager.SurvivorsRogueModel.CurRoleId, ModelManager_1
                    .ModelManager.SurvivorsRogueModel.CurRoleLevel)
            }, this.yAd = () => {
                this.CAd.RefreshByData(ModelManager_1.ModelManager.SurvivorsRogueModel.GainData
                    .GetWeaponGridDataList())
            }, this.vmt = () => {
                this.Pnt()
            }, this.IHd = () => {
                this.Pnt(!0)
            }
    }
    get LKd() {
        var t;
        return this.VNd && (t = this.VNd.Get(3)) && 0 < t ? t : 0
    }
    get tRd() {
        var t;
        return this.VNd && (t = this.VNd.Get(2)) && 0 < t ? this.cam = t : this.cam
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIHorizontalLayout],
            [2, UE.UIItem],
            [3, UE.UISprite],
            [4, UE.UISprite],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UISprite],
            [10, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var t = [];
        this.RoleGrid = new SurvivorsRogueRoleInfoGrid_1.SurvivorsRogueRoleInfoGrid, t.push(this.RoleGrid
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        this.aKu = this.GetSprite(4), this.nKu = this.GetSprite(3), this.vKd = this.GetSprite(9), this.yKd =
            this.GetSprite(6), this.SKd = this.GetText(5), this.MKd = this.GetText(8), this.EKd = this.GetItem(
                7)
            .GetOwner()
            .GetComponentByClass(UE.LGUICanvas.StaticClass()), this.Mhm = this.GetItem(10), this.Cmt = this.SKd
            .GetWidth(), this.CAd = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(1), this.O6u,
                void 0), this.TKd = CommonParamById_1.configCommonParamById.GetIntConfig(
                "PlayerHPAttenuateBufferSpeed"), this.bKd = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .GetSprite(4)), this.wKd = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeShow() {
        this.vAd(), this.yAd(), this.OnAddEventListener(), this.InitPlayerData()
    }
    OnBeforeHide() {
        this.OnRemoveEventListener()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange, this.vmt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated, this.jNd), this.WJd &&
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueRoleGainUpdate, this.vAd), this
            .QJd && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.SurvivorsRogueWeaponGainUpdate, this
                .yAd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange, this.vmt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated, this.jNd), this
            .WJd && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRogueRoleGainUpdate, this
                .vAd), this.QJd && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .SurvivorsRogueWeaponGainUpdate, this.yAd)
    }
    InitPlayerData() {
        var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel?.KscPlayerEntity;
        (t = t && t.GetSkillComp()
            ?.AttrSet_?.Attrs_) ? (this.VNd = t, this.Pnt(), this.Mhm.SetUIActive(!0)) : this.Mhm.SetUIActive(!
            1)
    }
    OnTick(t) {
        this.nmt(t)
    }
    Pnt(t = !1) {
        var e, i, s;
        this.VNd && (i = this.VNd.Get(4) ?? 0, e = this.LKd / this.tRd, i = Math.min(i / this.tRd, 1), this.dmt
            .Right = -(1 - e) * this.Cmt, this.EKd.SetRectClipOffset(this.dmt), s = Math.ceil(this.LKd) +
            "/" + Math.ceil(this.tRd), this.SKd.SetText(s), this.MKd.SetText(s), this.Cst(e), this.gst(i),
            this.dmt.Right = -(1 - e) * this.Cmt, this.EKd.SetRectClipOffset(this.dmt), t ? this.fst() :
            this.ist(), (this.snt = e) <= 0) && this.wKd.PlayOrReplaySequenceByName(DEAD_SEQUENCE_NAME)
    }
    gst(t) {
        var e = 0 < t;
        this.aKu.SetUIActive(e), e && this.aKu.SetFillAmount(t), this.RKd !== e && (this.RKd = e) && this.bKd
            .PlayLevelSequenceByName("Start")
    }
    Cst(t) {
        (t <= LOW_HP_PERCENT ? (this.vKd.SetUIActive(!0), this.nKu.SetUIActive(!1), this.vKd) : (this.vKd
            .SetUIActive(!1), this.nKu.SetUIActive(!0), this.nKu))
        .SetFillAmount(t)
    }
    fst() {
        var t, e;
        this.VNd && (t = this.LKd / this.tRd, (e = this.snt) <= t || (this.j1t = t, this.W1t = e, this.IKd = 0))
    }
    ist() {
        this.j1t = 0, this.W1t = 0, this.IKd = -1, this.yKd.SetUIActive(!1)
    }
    ast(t) {
        this.yKd.SetFillAmount(t), this.yKd.SetUIActive(!0)
    }
    nmt(t) {
        var e; - 1 === this.IKd || (this.IKd >= this.TKd && this.ist(), this.j1t >= this.W1t) || (e = this.IKd /
            this.TKd, e = MathUtils_1.MathUtils.Lerp(this.W1t, this.j1t, e), this.ast(e), this.IKd = this
            .IKd + t)
    }
    GetWeaponGrid(t) {
        return this.CAd.GetLayoutItemByKey(t)
    }
    GetWeaponGridByIndex(t) {
        return this.CAd.GetLayoutItemByIndex(t)
    }
    GetAllWeaponGrid() {
        return this.CAd.GetLayoutItemList()
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var e;
        if (!(t.length <= 2)) return "FirstWeapon" === (e = t[2]) ? (this.CAd?.GetLayoutItemByIndex(0))
            ?.GetGuideUiItemAndUiItemForShowEx(t) : "FirstTwoWeapon" === e && (t = this.GetGuideUiItem(
            "1")) ? [t, t] : void 0
    }
}
exports.SurvivorsRogueRoleStatePanel = SurvivorsRogueRoleStatePanel;
//# sourceMappingURL=SurvivorsRogueRoleStatePanel.js.map
