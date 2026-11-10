"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolScratchTicketCoByRoundId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolScratchTicketCo_1 = require("../Config/SolarSchoolScratchTicketCo");
DB = "db_solarschool.db";
FILE = "d.第二索拉_玩法.xlsx";
TABLE = "SolarSchoolScratchTicketCo";
COMMAND = "select BinData from `SolarSchoolScratchTicketCo` where RoundId=?";
KEY_PREFIX = "SolarSchoolScratchTicketCoByRoundId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolScratchTicketCoByRoundId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolScratchTicketCoByRoundId.GetConfig");
CONFIG_STAT_PREFIX = "configSolarSchoolScratchTicketCoByRoundId.GetConfig(";
exports.configSolarSchoolScratchTicketCoByRoundId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (t)
            {
                var e = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["RoundId", o]))
            {
                e = void 0;
                if ([i, e] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoundId", o]), i)
                {
                    const a = SolarSchoolScratchTicketCo_1.SolarSchoolScratchTicketCo.getRootAsSolarSchoolScratchTicketCo(new byte_buffer_1.ByteBuffer(new Uint8Array(e.buffer)));
                    return t && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, a)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolScratchTicketCoByRoundId.js.map
