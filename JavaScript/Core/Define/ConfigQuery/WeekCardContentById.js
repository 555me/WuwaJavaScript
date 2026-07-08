"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configWeekCardContentById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
WeekCardContent_1 = require("../Config/WeekCardContent");
DB = "db_weekcard.db";
FILE = "z.周卡.xlsx";
TABLE = "WeekCardContent";
COMMAND = "select BinData from `WeekCardContent` where Id=?";
KEY_PREFIX = "WeekCardContentById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configWeekCardContentById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configWeekCardContentById.GetConfig");
CONFIG_STAT_PREFIX = "configWeekCardContentById.GetConfig(";
exports.configWeekCardContentById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        t = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (o)
            {
                var C = KEY_PREFIX + `#${n})`;
                const i = ConfigCommon_1.ConfigCommon.GetConfig(C);
                if (i) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n]))
            {
                C = void 0;
                if ([t, C] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), t)
                {
                    const i = WeekCardContent_1.WeekCardContent.getRootAsWeekCardContent(new byte_buffer_1.ByteBuffer(new Uint8Array(C.buffer)));
                    return o && (t = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, i)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=WeekCardContentById.js.map
