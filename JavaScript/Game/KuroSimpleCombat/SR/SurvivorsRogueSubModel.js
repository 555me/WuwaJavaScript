"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueSubModel = void 0;
const KscSubModelBase_1 = require("../KscSubModelBase");
class SurvivorsRogueSubModel extends KscSubModelBase_1.KscSubModelBase {
        constructor() {
            super(...arguments), this.BulletDataTable = void 0, this.HNu = new Map, this.WeaponKscEntities = [],
                this.GoldNum = 0, this.KillComboStage = 0
        }
        GetSkillDtPath() {
            return SurvivorsRogueSubModel.SkillDtPath
        }
        GetEntityDtPath() {
            return SurvivorsRogueSubModel.EntityDtPath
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
            return this.HNu.clear(), this.WeaponKscEntities.length = 0, this.GoldNum = 0, !(this.KillComboStage = 0)
        }
    }(exports.SurvivorsRogueSubModel = SurvivorsRogueSubModel)
    .SkillDtPath = "/Game/Aki/Data/SimpleCombat/2_7XingCunZhe/Player/DT_KscSkill.DT_KscSkill", SurvivorsRogueSubModel
    .EntityDtPath = "/Game/Aki/Data/SimpleCombat/2_7XingCunZhe/Player/DT_KscEntity.DT_KscEntity", SurvivorsRogueSubModel
    .BulletDtPath = "/Game/Aki/Data/SimpleCombat/2_7XingCunZhe/CDT_KuroBulletData_XCZ_New.CDT_KuroBulletData_XCZ_New";
//# sourceMappingURL=SurvivorsRogueSubModel.js.map
