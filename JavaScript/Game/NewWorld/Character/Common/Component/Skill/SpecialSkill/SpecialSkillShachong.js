"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialSkillShachong = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../../../Core/Actor/ActorSystem"),
    FNameUtil_1 = require("../../../../../../../Core/Utils/FNameUtil"),
    GameplayTagUtils_1 = require("../../../../../../../Core/Utils/GameplayTagUtils"),
    GameModeModel_1 = require("../../../../../../World/Model/GameModeModel"),
    SpecialSkillBase_1 = require("./SpecialSkillBase"),
    LOADINGRANGE = 1e4;
class SpecialSkillShachong extends SpecialSkillBase_1.SpecialSkillBase {
    constructor() {
        super(...arguments), this.zGg = void 0, this.Hte = void 0, this.pZo = void 0, this.Qor = 0, this.OnEvent = (i, e) => {
            this.Hte && this.zGg?.D_K2_SetActorLocation(this.Hte.GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName("Root")), !1, void 0, !0)
        }
    }
    OnStart() {
        this.zGg = GameModeModel_1.GameModeModel.CreateIndependentStreamingSource([FNameUtil_1.FNameUtil.GetDynamicFName("Grid_Navigation")], LOADINGRANGE, 0), this.Hte = this.SpecialSkillComponent.Entity.GetComponent(3), this.zGg?.D_K2_SetActorLocation(this.Hte.GetSocketLocation(FNameUtil_1.FNameUtil.GetDynamicFName("Root")), !1, void 0, !0), this.pZo = this.SpecialSkillComponent.Entity.GetComponent(18), this.Qor = GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName("怪物.ML1WeiZuoShenWangMd00601.功能标签.变招点"), this.pZo?.AddGameplayEventListener(this.Qor, this.OnEvent)
    }
    OnEnd() {
        var i;
        this.zGg?.IsValid() && ((i = this.zGg.GetComponentByClass(UE.WorldPartitionStreamingSourceComponent.StaticClass()))?.IsValid() && i.DisableStreamingSource(), ActorSystem_1.ActorSystem.Put("SpecialSkillShachong.OnEnd", this.zGg), this.zGg = void 0), this.Hte = void 0, this.pZo?.RemoveGameplayEventListener(this.Qor, this.OnEvent), this.pZo = void 0
    }
}
exports.SpecialSkillShachong = SpecialSkillShachong;
//# sourceMappingURL=SpecialSkillShachong.js.map