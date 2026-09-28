"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configSkillButtonIndexByRoleType = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
SkillButtonIndex_1 = require("../Config/SkillButtonIndex");
DB = "db_skillbutton.db";
FILE = "j.技能按钮.xlsx";
TABLE = "SkillButtonIndex";
COMMAND = "select BinData from `SkillButtonIndex` where RoleType=?";
KEY_PREFIX = "SkillButtonIndexByRoleType";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configSkillButtonIndexByRoleType.Init");
getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configSkillButtonIndexByRoleType.GetConfigList");
CONFIG_LIST_STAT_PREFIX = "configSkillButtonIndexByRoleType.GetConfigList(";
exports.configSkillButtonIndexByRoleType = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfigList: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`);
        i = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (n)
            {
                var e = KEY_PREFIX + `#${o})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (C) return t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair))
            {
                const C = new Array;
                for (;;)
                {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["RoleType", o])) break;
                    var l = void 0;
                    if ([i, l] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RoleType", o]), !i) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                    l = SkillButtonIndex_1.SkillButtonIndex.getRootAsSkillButtonIndex(new byte_buffer_1.ByteBuffer(new Uint8Array(l.buffer)));
                    C.push(l)
                }
                return n && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C, C.length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=SkillButtonIndexByRoleType.js.map
