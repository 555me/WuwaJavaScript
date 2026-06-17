"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ConcertoResponseItem = void 0;
const UE = require("ue"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BattleUiRoleData_1 = require("../BattleUiRoleData"),
    BattleVisibleChildView_1 = require("./BattleChildView/BattleVisibleChildView"),
    BattleSkillExtraEffectRhythmItem_1 = require("./BattleSkillExtraEffectRhythmItem");
class ConcertoResponseItem extends BattleVisibleChildView_1.BattleVisibleChildView {
    constructor() {
        super(...arguments), this.Wst = void 0, this.E0 = void 0, this.Kst = void 0, this.Qst = void 0, this
            .Xst = void 0, this.hJ = 0, this.PJd = void 0, this.ufe = 0, this.o$e = t => {
                t === this.E0 && this.yTa()
            }, this.Yst = (t, e, i) => {
                t === this.E0 && this.RefreshVisible()
            }, this.AJd = (t, e) => {
                this.RefreshExtraEffect(t, e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    Initialize(t) {
        super.Initialize(t), this.InitChildType(46), this.Ore()
    }
    OnBeforeDestroy() {
        this.Refresh(void 0)
    }
    Reset() {
        this.kre(), this.PJd && (this.PJd.Stop(), this.PJd.Destroy(), this.PJd = void 0), super.Reset()
    }
    Refresh(t) {
        t && 2 !== t.RoleConfig?.RoleType ? (this.Wst = t, this.E0 = t?.EntityHandle?.Id, this.Kst = this.Wst
            .GameplayTagComponent, this.Qst = this.Wst.ElementConfig, 0 !== this.hJ && (ResourceSystem_1
                .ResourceSystem.CancelAsyncLoad(this.hJ), this.hJ = 0), this.Jst(this.Wst.ElementType), this
            .yTa(), this.RefreshVisible()) : (this.Wst = void 0, this.E0 = void 0, this.Kst = void 0, this
            .Xst = void 0, this.Qst = void 0, this.SetVisible(1, !1))
    }
    GetEntityId() {
        return this.E0
    }
    Ore() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiElementEnergyChanged, this.o$e),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiElementHideTagChanged, this.Yst),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiConcertoExtraEffectRefresh, this.AJd)
    }
    kre() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiElementEnergyChanged, this.o$e),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiElementHideTagChanged, this.Yst),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiConcertoExtraEffectRefresh, this
                .AJd)
    }
    RefreshVisible() {
        if (this.Wst)
            if (ModelManager_1.ModelManager.FunctionModel.IsOpen(10036)) {
                for (const t of BattleUiRoleData_1.BattleUiRoleData.HideElementTagList)
                    if (this.Kst.HasTag(t)) return void this.SetVisible(1, !1);
                this.SetVisible(1, !0)
            } else this.SetVisible(1, !1)
    }
    RefreshExtraEffect(t, e) {
        if (0 === t) this.PJd && this.PJd.SetComponentActive(!1);
        else {
            if (this.PJd) {
                if (this.PJd.GetEffectType() === this.ufe) return this.PJd.SetComponentActive(!0), void this.PJd
                    .Refresh(e);
                this.PJd.Destroy(), this.PJd = void 0
            }
            1 === (this.ufe = t) && (this.PJd = new BattleSkillExtraEffectRhythmItem_1
                .BattleSkillExtraEffectRhythmItem, this.PJd.Init(this.RootItem), this.PJd
                .SetComponentActive(!0), this.PJd.Refresh(e)), this.PJd?.SetEffectType(t)
        }
    }
    Jst(t) {
        var e, i, s;
        this.Xst !== t && (e = this.Qst.Icon5, i = this.GetTexture(1), s = this.GetSprite(0), this
            .SetElementIcon(e, i, this.Xst), i.SetColor(this.Wst.ElementColor), s.SetColor(this.Wst
                .ElementColor), this.Xst = t)
    }
    yTa() {
        this.GetSprite(0)
            .SetFillAmount(this.GetElementPercent())
    }
    GetElementPercent() {
        return this.Wst ? this.Wst.GetElementAttributePercent() : 0
    }
}
exports.ConcertoResponseItem = ConcertoResponseItem;
//# sourceMappingURL=ConcertoResponseItem.js.map
