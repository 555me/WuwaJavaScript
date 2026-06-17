"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ActivityTetrisConfig = void 0;
const Log_1 = require("../../../../../../Core/Common/Log");
TetrisByActivityId_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisByActivityId");
TetrisByActivityIdAndGroupId_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisByActivityIdAndGroupId");
TetrisById_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisById");
TetrisGemById_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisGemById");
TetrisMapByMapId_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisMapByMapId");
TetrisPresetByLevelIdAndRound_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisPresetByLevelIdAndRound");
TetrisSettingByKey_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisSettingByKey");
TetrisShapeAll_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisShapeAll");
TetrisShapeById_1 = require("../../../../../../Core/Define/ConfigQuery/TetrisShapeById");
ConfigBase_1 = require("../../../../../../Core/Framework/ConfigBase");
StringUtils_1 = require("../../../../../../Core/Utils/StringUtils");
TerisDefine_1 = require("../TerisDefine");
class ActivityTetrisConfig extends ConfigBase_1.ConfigBase
{

    GetAllShape()
    {

        var e = [];
        for (const r of TetrisShapeAll_1.configTetrisShapeAll.GetConfigList()) e.push(this.GetTetrisShape(r.Id));
        return e
    }
    GetTetrisShape(e)
    {

        var e = TetrisShapeById_1.configTetrisShapeById.GetConfig(e);
        i = [e.Column1, e.Column2, e.Column3, e.Column4, e.Column5];
        let t = 0;
        o = 0;
        for (let e = 0; e < i.length; e++) i[e] && (i[e].length > t && (t = i[e].length); o = e + 1);
        if (0 === t) return {

            Id: e.Id,
            Weight: e.Weight,
            Matrix: []
        };
        var n = [];
        for (let e = 0; e < t; e++) n[e] = [];
        for (let r = 0; r < o; r++)
        {

            var s = i[r];
            for (let e = 0; e < t; e++)
            {

                var y = s && e < s.length ? s[e] : "0";
                n[e][r] = "1" === y ? 1 : 0
            }
        }
        return {

            Id: e.Id,
            Weight: e.Weight,
            Matrix: n
        }
    }
    GetTetrisMap(e)
    {

        var i = [];
        t = TetrisMapByMapId_1.configTetrisMapByMapId.GetConfigList(e);
        for (let r = 0; r < TerisDefine_1.BOARDROWS; r++)
        {

            i[r] = [];
            for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++)
            {

                var o = StringUtils_1.StringUtils.Format("Column{

                    0
                }
                ",(e+1).toString());
                o = t[r][o];
                i[r][e] = o
            }
        }
        return i
    }
    GetBlocksFromConfig(e, r)
    {

        e = TetrisPresetByLevelIdAndRound_1.configTetrisPresetByLevelIdAndRound.GetConfigList(e, r);
        if (e)
        {

            var i = [];
            for (const o of e)
            {

                var t = this.GetTetrisShape(o.ShapeId);
                i.push(t)
            }
            return i
        }
    }
    GetAllGroupByActivityId(e)
    {

        var r = TetrisByActivityId_1.configTetrisByActivityId.GetConfigList(e);
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "俄罗斯方块配置找不到对应的活动id", ["activityId", e]), [];
        var i = new Map;
        for (const s of r) i.has(s.GroupId) || i.set(s.GroupId, []), i.get(s.GroupId).push(s.Id);
        var t, o;
        n = [];
        for ([t, o] of i) n.push(
        {

            GroupId: t,
            ChallengeIds: o
        });
        return n
    }
    GetLevelConfig(e)
    {

        var r = TetrisById_1.configTetrisById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "俄罗斯方块找不到对应关卡配置", ["id", e]), r
    }
    GetGroupLevels(e, r)
    {

        var i = TetrisByActivityIdAndGroupId_1.configTetrisByActivityIdAndGroupId.GetConfigList(e, r);
        return i || Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "俄罗斯方块找不到对应关卡配置", ["activityId", e], ["groupId", r]), i
    }
    GetSetting(e)
    {

        var r = TetrisSettingByKey_1.configTetrisSettingByKey.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "俄罗斯方块找不到对应游戏设置", ["key", e]), r
    }
    GetGemConfig(e)
    {

        var r = TetrisGemById_1.configTetrisGemById.GetConfig(e);
        return r || Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "俄罗斯方块找不到对应宝石配置", ["id", e]), r
    }
}
exports.ActivityTetrisConfig = ActivityTetrisConfig;
//# sourceMappingURL=ActivityTetrisConfig.js.map
