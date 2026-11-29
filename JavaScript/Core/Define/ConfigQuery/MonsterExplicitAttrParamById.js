"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMonsterExplicitAttrParamById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MonsterExplicitAttrParam_1 = require("../Config/MonsterExplicitAttrParam");
DB = "db_monsterexplicitattr.db";
FILE = "g.怪物防御值外显.xlsx";
TABLE = "MonsterExplicitAttrParam";
COMMAND = "select BinData from `MonsterExplicitAttrParam` where Id=?";
KEY_PREFIX = "MonsterExplicitAttrParamById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMonsterExplicitAttrParamById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMonsterExplicitAttrParamById.GetConfig");
CONFIG_STAT_PREFIX = "configMonsterExplicitAttrParamById.GetConfig(";
exports.configMonsterExplicitAttrParamById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (t; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`);
        n = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n)
        {
            if (o)
            {
                var r = KEY_PREFIX + `#${t})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t]))
            {
                r = void 0;
                if ([n, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), n)
                {
                    const e = MonsterExplicitAttrParam_1.MonsterExplicitAttrParam.getRootAsMonsterExplicitAttrParam(new byte_buffer_1.ByteBuffer(new Uint8Array(r.buffer)));
                    return o && (n = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, e)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MonsterExplicitAttrParamById.js.map
