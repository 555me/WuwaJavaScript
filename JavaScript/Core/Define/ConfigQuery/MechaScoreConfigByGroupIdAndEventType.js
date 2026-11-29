"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configMechaScoreConfigByGroupIdAndEventType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
MechaScoreConfig_1 = require("../Config/MechaScoreConfig");
DB = "db_mechascoreconfig.db";
FILE = "j.机甲赛道计分配置.xlsx";
TABLE = "MechaScoreConfig";
COMMAND = "select BinData from `MechaScoreConfig` where GroupId=? And ScoreEventType=?";
KEY_PREFIX = "MechaScoreConfigByGroupIdAndEventType";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMechaScoreConfigByGroupIdAndEventType.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMechaScoreConfigByGroupIdAndEventType.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configMechaScoreConfigByGroupIdAndEventType.GetConfigList(";
exports.configMechaScoreConfigByGroupIdAndEventType = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o, n; e = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n})`);
        t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (e)
            {
                var r = KEY_PREFIX + `#${o}#${n})`;
                const f = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (f) return i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, n, ...logPair))
            {
                const f = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["GroupId", o], ["ScoreEventType", n])) break;
                    var C = void 0;
                    if ([t, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GroupId", o], ["ScoreEventType", n]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    C = MechaScoreConfig_1.MechaScoreConfig.getRootAsMechaScoreConfig(new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    f.push(C)
                }
                return e && (r = KEY_PREFIX + `#${o}#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, f, f.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), f
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MechaScoreConfigByGroupIdAndEventType.js.map
