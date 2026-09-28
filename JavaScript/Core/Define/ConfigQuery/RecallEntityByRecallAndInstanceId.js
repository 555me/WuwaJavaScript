"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.configRecallEntityByRecallAndInstanceId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer");
Stats_1 = require("../../Common/Stats");
ConfigCommon_1 = require("../../Config/ConfigCommon");
RecallEntity_1 = require("../Config/RecallEntity");
DB = "db_questrecall.db";
FILE = "r.任务回顾.xlsx";
TABLE = "RecallEntity";
COMMAND = "select BinData from `RecallEntity` where RecallId=? AND InstanceId=?";
KEY_PREFIX = "RecallEntityByRecallAndInstanceId";
logPair = [["数据库", DB], ["文件", FILE], ["表名", TABLE], ["语句", COMMAND]];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configRecallEntityByRecallAndInstanceId.Init");
getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configRecallEntityByRecallAndInstanceId.GetConfig");
CONFIG_STAT_PREFIX = "configRecallEntityByRecallAndInstanceId.GetConfig(";
exports.configRecallEntityByRecallAndInstanceId = {
    Init: () =>
    {
        initStat?.Start();
        handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND), initStat?.Stop()
    },
    GetConfig: (n, t; o = !0) =>
    {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n}#${t})`);
        i = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i)
        {
            if (o)
            {
                var a = KEY_PREFIX + `#${n}#${t})`;
                const l = ConfigCommon_1.ConfigCommon.GetConfig(a);
                if (l) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && ConfigCommon_1.ConfigCommon.BindInt(handleId, 2, t, ...logPair) && 0 < ConfigCommon_1.ConfigCommon.Step(handleId, !0, ...logPair, ["RecallId", n], ["InstanceId", t]))
            {
                a = void 0;
                if ([i, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["RecallId", n], ["InstanceId", t]), i)
                {
                    const l = RecallEntity_1.RecallEntity.getRootAsRecallEntity(new byte_buffer_1.ByteBuffer(new Uint8Array(a.buffer)));
                    return o && (i = KEY_PREFIX + `#${n}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, l)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), l
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=RecallEntityByRecallAndInstanceId.js.map
