"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configDangoBrawlPassiveSkillById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
DangoBrawlPassiveSkill_1 = require("../Config/DangoBrawlPassiveSkill");
DB = "db_dangobrawl.db";
FILE = "t.团子乱斗战斗.xlsx";
TABLE = "DangoBrawlPassiveSkill";
COMMAND = "select BinData from `DangoBrawlPassiveSkill` where Id=?";
KEY_PREFIX = "DangoBrawlPassiveSkillById";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlPassiveSkillById.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configDangoBrawlPassiveSkillById.GetConfig");
CONFIG_STAT_PREFIX = "configDangoBrawlPassiveSkillById.GetConfig(";
exports.configDangoBrawlPassiveSkillById = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (o; n = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`);
        a = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a)
        {
            if (n)
            {
                var t = KEY_PREFIX + `#${o})`;
                const e = ConfigCommon_1.ConfigCommon.GetConfig(t);
                if (e) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o]))
            {
                t = void 0;
                if ([a, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), a)
                {
                    const e = DangoBrawlPassiveSkill_1.DangoBrawlPassiveSkill.getRootAsDangoBrawlPassiveSkill(new byte_buffer_1.ByteBuffer(new Uint8Array(t.buffer)));
                    return n && (a = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(a, e)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), e
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=DangoBrawlPassiveSkillById.js.map
