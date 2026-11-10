"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolAffairsOptionByGroupId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolAffairsOption_1 = require("../Config/SolarSchoolAffairsOption");
DB = "db_solarschool.db";
FILE = "d.第二索拉_玩法.xlsx";
TABLE = "SolarSchoolAffairsOption";
COMMAND = "select BinData from `SolarSchoolAffairsOption` where GroupId=?";
KEY_PREFIX = "SolarSchoolAffairsOptionByGroupId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolAffairsOptionByGroupId.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolAffairsOptionByGroupId.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolAffairsOptionByGroupId.GetConfigList(";
exports.configSolarSchoolAffairsOptionByGroupId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; i = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        t = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t)
        {
            if (i)
            {
                var r = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(r);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const a = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["GroupId", o])) break;
                    var f = void 0;
                    if ([t, f] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["GroupId", o]), !t) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    f = SolarSchoolAffairsOption_1.SolarSchoolAffairsOption.getRootAsSolarSchoolAffairsOption(new byte_buffer_1.ByteBuffer(new Uint8Array(f.buffer)));
                    a.push(f)
                }
                return i && (r = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(r, a, a.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolAffairsOptionByGroupId.js.map
