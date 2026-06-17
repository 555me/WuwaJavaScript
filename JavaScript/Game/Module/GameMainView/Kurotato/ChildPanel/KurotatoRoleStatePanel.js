"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoRoleStatePanel = void 0;
const UE = require("ue"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LOW_HP_PERCENT = .2,
    DEAD_SEQUENCE_NAME = "Dead";
class KurotatoRoleStatePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.VNd = void 0, this.aKu = void 0, this.nKu = void 0, this.vKd = void 0, this
            .yKd = void 0, this.SKd = void 0, this.MKd = void 0, this.EKd = void 0, this.Mhm = void 0, this
            .Vbi = void 0, this.RL1 = void 0, this.Cmt = 0, this.dmt = new UE.Margin, this.snt = -1, this.j1t =
            0, this.W1t = 0, this.IKd = -1, this.TKd = 0, this.cam = -1, this.bKd = void 0, this.RKd = !1, this
            .wKd = void 0, this.jNd = () => {
                this.InitPlayerData()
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
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UISprite],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UISprite],
            [10, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {}
    OnStart() {
        this.aKu = this.GetSprite(1), this.nKu = this.GetSprite(0), this.vKd = this.GetSprite(6), this.yKd =
            this.GetSprite(3), this.SKd = this.GetText(2), this.MKd = this.GetText(5), this.EKd = this.GetItem(
                4)
            .GetOwner()
            .GetComponentByClass(UE.LGUICanvas.StaticClass()), this.Mhm = this.GetItem(7), this.Cmt = this.SKd
            .GetWidth(), this.TKd = CommonParamById_1.configCommonParamById.GetIntConfig(
                "PlayerHPAttenuateBufferSpeed"), this.bKd = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .GetSprite(1)), this.wKd = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()),
            this.Vbi = this.GetSprite(9), this.RL1 = this.GetText(10)
    }
    OnBeforeShow() {
        this.OnAddEventListener(), this.InitPlayerData()
    }
    OnBeforeHide() {
        this.OnRemoveEventListener()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TextLanguageChange, this.vmt), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated, this.jNd)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TextLanguageChange, this.vmt), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnKscPlayerHpChanged, this.IHd), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.SurvivorsRoguePlayerEntityCreated, this.jNd)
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
        var i, e, s;
        this.VNd && (e = this.VNd.Get(4) ?? 0, i = this.LKd / this.tRd, e = Math.min(e / this.tRd, 1), this.dmt
            .Right = -(1 - i) * this.Cmt, this.EKd.SetRectClipOffset(this.dmt), s = Math.ceil(this.LKd) +
            "/" + Math.ceil(this.tRd), this.SKd.SetText(s), this.MKd.SetText(s), this.Cst(i), this.gst(e),
            this.dmt.Right = -(1 - i) * this.Cmt, this.EKd.SetRectClipOffset(this.dmt), t ? this.fst() :
            this.ist(), (this.snt = i) <= 0 && this.wKd.PlayOrReplaySequenceByName(DEAD_SEQUENCE_NAME), this
            .RefreshExp())
    }
    gst(t) {
        var i = 0 < t;
        this.aKu.SetUIActive(i), i && this.aKu.SetFillAmount(t), this.RKd !== i && (this.RKd = i) && this.bKd
            .PlayLevelSequenceByName("Start")
    }
    Cst(t) {
        (t <= LOW_HP_PERCENT ? (this.vKd.SetUIActive(!0), this.nKu.SetUIActive(!1), this.vKd) : (this.vKd
            .SetUIActive(!1), this.nKu.SetUIActive(!0), this.nKu))
        .SetFillAmount(t)
    }
    fst() {
        var t, i;
        this.VNd && (t = this.LKd / this.tRd, (i = this.snt) <= t || (this.j1t = t, this.W1t = i, this.IKd = 0))
    }
    ist() {
        this.j1t = 0, this.W1t = 0, this.IKd = -1, this.yKd.SetUIActive(!1)
    }
    ast(t) {
        this.yKd.SetFillAmount(t), this.yKd.SetUIActive(!0)
    }
    nmt(t) {
        var i; - 1 === this.IKd || (this.IKd >= this.TKd && this.ist(), this.j1t >= this.W1t) || (i = this.IKd /
            this.TKd, i = MathUtils_1.MathUtils.Lerp(this.W1t, this.j1t, i), this.ast(i), this.IKd = this
            .IKd + t)
    }
    RefreshExp() {
        var t, i, e, s = ModelManager_1.ModelManager.KurotatoModel,
            h = ConfigManager_1.ConfigManager.KurotatoConfig,
            r = s.GetCurLevelId();
        0 !== r && (t = s.BattleData.GetRoleLevel(), s = s.BattleData.GetRoleExp(), r = h.GetLevelConfig(r), e =
            h.GetMaxLevel(r.ActivityId), i = h.GetExpByLevel(t, r.ActivityId), e <= t ? this.Vbi
            .SetFillAmount(1) : (e = h.GetExpByLevel(t + 1, r.ActivityId), this.Vbi.SetFillAmount((s - i) /
                (e - i))), this.RL1.SetText(t.toString()))
    }
}
exports.KurotatoRoleStatePanel = KurotatoRoleStatePanel;
//# sourceMappingURL=KurotatoRoleStatePanel.js.map
