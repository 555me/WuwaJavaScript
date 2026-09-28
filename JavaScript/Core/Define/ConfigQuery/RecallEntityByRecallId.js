"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRecallEntityByRecallId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RecallEntity_1 = require("../Config/RecallEntity");
DB = "db_questrecall.db";
FILE = "r.任务回顾.xlsx";
TABLE = "RecallEntity";
COMMAND = "select BinData from `RecallEntity` where RecallId=?";
KEY_PREFIX = "RecallEntityByRecallId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRecallEntityByRecallId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRecallEntityByRecallId.GetConfig");
CONFIG_STAT_PREFIX = "configRecallEntityByRecallId.GetConfig(";
exports.configRecallEntityByRecallId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`);
        e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e)
        {
            if (o)
            {
                var i = KEY_PREFIX + `#${n})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (l) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["RecallId", n]))
            {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RecallId", n]), e)
                {
                    const l = RecallEntity_1.RecallEntity.getRootAsRecallEntity(new byte_buffer_1.ByteBuffer(new Uint8Array(i.buffer)));
                    return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, l)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RecallEntityByRecallId.js.map
