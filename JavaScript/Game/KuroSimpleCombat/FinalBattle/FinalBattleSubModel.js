"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FinalBattleSubModel = void 0;
const KscSubModelBase_1 = require("../KscSubModelBase");
class FinalBattleSubModel extends KscSubModelBase_1.KscSubModelBase {
        constructor() {
            super(...arguments), this.BulletDataTable = void 0, this.HNu = new Map
        }
        GetSkillDtPath() {
            return FinalBattleSubModel.SkillDtPath
        }
        GetEntityDtPath() {
            return FinalBattleSubModel.EntityDtPath
        }
        GetBulletDtPath() {
            return FinalBattleSubModel.BulletDtPath
        }
        GetEntity(t) {
            return this.HNu.get(t)
        }
        GetAllEntities(e) {
            e.length = 0, this.HNu.forEach(t => {
                e.push(t)
            })
        }
        TryAddEntity(t) {
            var e;
            return t && t.IsValid() ? (e = t.Uid, this.HNu.has(e) ? "实体数据已存在" : void this.HNu.set(e, t)) : "实体数据无效"
        }
        RemoveEntity(t) {
            var e = this.HNu.get(t);
            return e && this.HNu.delete(t), e
        }
        OnClear() {
            return this.HNu.clear(), !(this.BulletDataTable = void 0)
        }
    }(exports.FinalBattleSubModel = FinalBattleSubModel)
    .SkillDtPath = "", FinalBattleSubModel.EntityDtPath = "", FinalBattleSubModel.BulletDtPath =
    "/Game/Aki/Data/SimpleCombat/3_5FinalBattle/DT_KuroBulletData_FinalBattle.DT_KuroBulletData_FinalBattle";
//# sourceMappingURL=FinalBattleSubModel.js.map
