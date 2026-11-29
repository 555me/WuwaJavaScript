"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMonsterExplicitAttrParamAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MonsterExplicitAttrParam_1 = require("../Config/MonsterExplicitAttrParam");
DB = "db_monsterexplicitattr.db";
FILE = "g.怪物防御值外显.xlsx";
TABLE = "MonsterExplicitAttrParam";
COMMAND = "select BinData from `MonsterExplicitAttrParam`";
KEY_PREFIX = "MonsterExplicitAttrParamAll";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMonsterExplicitAttrParamAll.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMonsterExplicitAttrParamAll.GetConfigList");
exports.configMonsterExplicitAttrParamAll = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (t = !0) =>
    {
        var o;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(); o = ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair))
        {
            if (t)
            {
                var i = KEY_PREFIX + ")";
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
            }
            const r = new Array;
            for (;;)
            {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var n = void 0;
                if ([o, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !o) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                n = MonsterExplicitAttrParam_1.MonsterExplicitAttrParam.getRootAsMonsterExplicitAttrParam(new byte_buffer_1.ByteBuffer(new Uint8Array(n.buffer)));
                r.push(n)
            }
            return t && (i = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(i, r, r.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MonsterExplicitAttrParamAll.js.map
