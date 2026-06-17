"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleSort = void 0;
const ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
RoleDefine_1 = require("../../../../../RoleUi/RoleDefine");
CommonSort_1 = require("./CommonSort");
class RoleSort extends CommonSort_1.CommonSort
{

    constructor()
    {

        super(...arguments);
        this.oRt = (e, i, t) =>
        {

            e = e.GetLevelData();
            i = i.GetLevelData();
            return e.GetLevel() !== i.GetLevel() ? (i.GetLevel() - e.GetLevel()) * (t ? -1 : 1) : e.GetBreachLevel() !== i.GetBreachLevel() ? (i.GetBreachLevel() - e.GetBreachLevel()) * (t ? -1 : 1) : void 0
        };
        this.KDt = (e, i, t) =>
        {

            e = e.GetRoleConfig().QualityId;
            i = i.GetRoleConfig().QualityId;
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.XRt = (e, i, t) =>
        {

            var r = e;
            s = i;
            let h = -1;
            n = -1;
            var o = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems();
            for (let e = 0; e < o.length; e++)
            {

                var a = o[e];
                r.GetDataId() === a.GetConfigId && (h = e);
                s.GetDataId() === a.GetConfigId && (n = e)
            }
            e = void 0 !== o[h];
            i = void 0 !== o[n];
            if (e || i) return e != i ? (i ? 1 : 0) - (e ? 1 : 0) : h - n
        };
        this.$Rt = (e, i, t) =>
        {

            if (e.GetRoleConfig().Priority !== i.GetRoleConfig().Priority) return (i.GetRoleConfig().Priority - e.GetRoleConfig().Priority) * (t ? -1 : 1)
        };
        this.YRt = (e, i, t) =>
        {

            e = e.GetResonanceData();
            i = i.GetResonanceData();
            e = e.GetResonantChainGroupIndex();
            i = i.GetResonantChainGroupIndex();
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.JRt = (e, i, t) =>
        {

            e = e.GetResonanceData();
            i = i.GetResonanceData();
            e = e.GetResonanceIncreaseLevel();
            i = i.GetResonanceIncreaseLevel();
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.zRt = (e, i, t) =>
        {};
        this.ZRt = (e, i, t) =>
        {

            var e = e.GetFavorData();
            i = i.GetFavorData();
            r = e.GetFavorLevel();
            s = i.GetFavorLevel();
            if (e && i) return r !== s ? (s - r) * (t ? -1 : 1) : (s = e.GetFavorExp()) !== (r = i.GetFavorExp()) ? (r - s) * (t ? -1 : 1) : void 0
        };
        this.eUt = (e, i, t) =>
        {

            e = e.GetRoleCreateTime();
            i = i.GetRoleCreateTime();
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.tUt = (e, i, t) =>
        {

            e = e.GetAttributeData();
            i = i.GetAttributeData();
            e = e.GetAttrValueById(RoleDefine_1.HP_ATTR_ID);
            i = i.GetAttrValueById(RoleDefine_1.HP_ATTR_ID);
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.iUt = (e, i, t) =>
        {

            e = e.GetAttributeData();
            i = i.GetAttributeData();
            e = e.GetAttrValueById(RoleDefine_1.ATTACK_ATTR_ID);
            i = i.GetAttrValueById(RoleDefine_1.ATTACK_ATTR_ID);
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.bua = (e, i, t) =>
        {

            var r;
            s = ModelManager_1.ModelManager.RoguelikeModel.SelectRoleViewShowRoleList.includes(e.GetRoleId()) && 0 !== e.GetLevelData().GetLevel();
            return s !== (ModelManager_1.ModelManager.RoguelikeModel.SelectRoleViewShowRoleList.includes(i.GetRoleId()) && 0 !== i.GetLevelData().GetLevel()) || (s = ModelManager_1.ModelManager.RoguelikeModel.SelectRoleViewRecommendRoleList.includes(e.GetRoleId())) !== ModelManager_1.ModelManager.RoguelikeModel.SelectRoleViewRecommendRoleList.includes(i.GetRoleId()) ? s ? -1 : 1 : (s = e.GetLevelData().GetLevel()) !== (r = i.GetLevelData().GetLevel()) ? r < s ? -1 : 1 : (r = e.GetRoleConfig().QualityId) !== (s = i.GetRoleConfig().QualityId) ? s < r ? -1 : 1 : (s = e.GetRoleId(), (r = i.GetRoleId()) < s ? -1 : s < r ? 1 : 0)
        };
        this.GQ_ = (e, i, t) =>
        {

            e = ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(e.GetRoleId());
            if (e !== ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(i.GetRoleId())) return e ? -1 : 1
        };
        this.oUt = (e, i, t) =>
        {

            e = e.GetAttributeData();
            i = i.GetAttributeData();
            e = e.GetAttrValueById(RoleDefine_1.DEF_ATTR_ID);
            i = i.GetAttrValueById(RoleDefine_1.DEF_ATTR_ID);
            if (e !== i) return (i - e) * (t ? -1 : 1)
        };
        this.rUt = (e, i, t) =>
        {

            var r = ModelManager_1.ModelManager.RoleSelectModel;
            e = e.GetDataId();
            i = i.GetDataId();
            e = r.GetRoleIndex(e);
            r = r.GetRoleIndex(i);
            return e <= 0 || r <= 0 ? (r ? 1 : 0) - (e ? 1 : 0) : e !== r ? e - r : void 0
        };
        this.nUt = (e, i, t) =>
        {

            e = e.IsTrialRole();
            i = i.IsTrialRole();
            if (e !== i) return ((i ? 1 : 0) - (e ? 1 : 0)) * (t ? -1 : 1)
        };
        this.VQd = (e, i, t) =>
        {

            if (ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId)
            {

                var r = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId);
                r = [...r.RecommendRoleBottom, ...r.RecommendRole];
                e = r.includes(e.GetRoleId()) ? 1 : 0;
                r = r.includes(i.GetRoleId()) ? 1 : 0;
                if (e != r) return (r - e) * (t ? -1 : 1)
            }
        };
        this.sUt = (e, i, t) =>
        {

            var r = ModelManager_1.ModelManager.TowerModel.CurrentSelectDifficulties;
            return (ModelManager_1.ModelManager.TowerModel.GetRoleRemainCost(e.GetRoleId(), r) - ModelManager_1.ModelManager.TowerModel.GetRoleRemainCost(i.GetRoleId(), r)) * (t ? -1 : 1)
        }
    }
    OnInitSortMap()
    {

        this.SortMap.set(1; this.oRt);
        this.SortMap.set(2; this.KDt);
        this.SortMap.set(3; this.XRt);
        this.SortMap.set(4; this.$Rt);
        this.SortMap.set(5; this.YRt);
        this.SortMap.set(6; this.JRt);
        this.SortMap.set(7; this.zRt);
        this.SortMap.set(8; this.ZRt);
        this.SortMap.set(9; this.eUt);
        this.SortMap.set(10; this.tUt);
        this.SortMap.set(11; this.iUt);
        this.SortMap.set(12; this.oUt);
        this.SortMap.set(13; this.rUt);
        this.SortMap.set(14; this.rUt);
        this.SortMap.set(15; this.nUt);
        this.SortMap.set(16; this.sUt);
        this.SortMap.set(17; this.bua);
        this.SortMap.set(18; this.GQ_);
        this.SortMap.set(19; this.VQd)
    }
}
exports.RoleSort = RoleSort;
//# sourceMappingURL=RoleSort.js.map
