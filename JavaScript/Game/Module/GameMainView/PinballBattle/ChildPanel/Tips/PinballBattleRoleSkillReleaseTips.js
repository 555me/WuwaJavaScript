"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattleRoleSkillReleaseTips = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../Core/Common/CustomPromise"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    PinballBattleTipsBase_1 = require("./PinballBattleTipsBase");
class PinballBattleRoleSkillReleaseTips extends PinballBattleTipsBase_1.PinballBattleTipsBase {
    constructor() {
        super(...arguments), this.Wke = [], this.wup = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILayoutBase],
            [1, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.Pup(e.RoleId), this.wup = new GenericLayout_1.GenericLayout(this.GetLayoutBase(0), () => new PinballBattleRoleSkillTipsItem), await this.wup?.RefreshByDataAsync(this.Wke)
    }
    AddNewRole(e) {
        this.Pup(e) && this.RootItem && (this.wup?.RefreshByData(this.Wke), this.ResetCloseTimer())
    }
    Pup(e) {
        return !this.Wke.includes(e) && (this.Wke.push(e), !0)
    }
    async OnBeforeHideAsync() {
        const t = [];
        this.wup?.GetLayoutItemList().forEach(e => {
            t.push(e.PlayCloseSequence())
        }), await Promise.all(t)
    }
    OnBeforeHide() {
        const t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController,
            i = t.GetModel();
        this.Wke.forEach(e => {
            e = i.GetRoleSlotIndex(e);
            void 0 !== e && t.OnInputUseSkill(e)
        })
    }
}
exports.PinballBattleRoleSkillReleaseTips = PinballBattleRoleSkillReleaseTips;
class PinballBattleRoleSkillTipsItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Hea = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Hea.PlayLevelSequenceByName("Start")
    }
    OnBeforeDestroy() {
        this.Hea?.Clear()
    }
    async PlayCloseSequence() {
        this.Hea?.StopPlayingSequence(), await this.Hea?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise)
    }
    Refresh(e, t, i) {
        e = ConfigManager_1.ConfigManager.PinballConfig.GetPinballRoleConfigById(e);
        this.SetTextureShowUntilLoaded(e.RoleSkillReleaseIcon, this.GetTexture(0)), this.GetText(1)?.ShowTextNew(e.RoleSkillReleaseDesc)
    }
}
//# sourceMappingURL=PinballBattleRoleSkillReleaseTips.js.map