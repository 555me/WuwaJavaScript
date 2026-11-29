"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configWanderingTrailsEnemyById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
WanderingTrailsEnemy_1 = require("../Config/WanderingTrailsEnemy");
DB = "db_wanderingtrails.db";
FILE = "p.漂泊行迹.xlsx";
TABLE = "WanderingTrailsEnemy";
COMMAND = "select BinData from `WanderingTrailsEnemy` where Id=?";
KEY_PREFIX = "WanderingTrailsEnemyById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsEnemyById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWanderingTrailsEnemyById.GetConfig");
CONFIG_STAT_PREFIX = "configWanderingTrailsEnemyById.GetConfig(";
exports.configWanderingTrailsEnemyById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        e = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (i)
            {
                var t = KEY_PREFIX + `#${n})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (a) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), e)
                {
                    const a = WanderingTrailsEnemy_1.WanderingTrailsEnemy.getRootAsWanderingTrailsEnemy(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return i && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WanderingTrailsEnemyById.js.map
