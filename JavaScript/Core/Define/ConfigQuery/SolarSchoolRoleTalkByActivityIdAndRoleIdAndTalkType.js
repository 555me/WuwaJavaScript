"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SolarSchoolRoleTalk_1 = require("../Config/SolarSchoolRoleTalk");
DB = "db_solarschool.db";
FILE = "d.第二索拉_角色.xlsx";
TABLE = "SolarSchoolRoleTalk";
COMMAND = "select BinData from `SolarSchoolRoleTalk` where ActivityId=? and RoleId=? and TalkType=?";
KEY_PREFIX = "SolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType.GetConfigList(";
exports.configSolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o, n, i; t = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o}#${n}#${i})`);
        l = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (l)
        {
            if (t)
            {
                var a = KEY_PREFIX + `#${o}#${n}#${i})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (C) return e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (l = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, n, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 3, i, ...logPair))
            {
                const C = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ActivityId", o], ["RoleId", n], ["TalkType", i])) break;
                    var d = void 0;
                    if ([l, d] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ActivityId", o], ["RoleId", n], ["TalkType", i]), !l) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    d = SolarSchoolRoleTalk_1.SolarSchoolRoleTalk.getRootAsSolarSchoolRoleTalk(new byte_buffer_1.ByteBuffer(new Uint8Array(d.buffer)));
                    C.push(d)
                }
                return t && (a = KEY_PREFIX + `#${o}#${n}#${i})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, C, C.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SolarSchoolRoleTalkByActivityIdAndRoleIdAndTalkType.js.map
