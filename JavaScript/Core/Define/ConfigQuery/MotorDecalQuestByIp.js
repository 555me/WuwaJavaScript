"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorDecalQuestByIp = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorDecalQuest_1 = require("../Config/MotorDecalQuest"),
    DB = "db_motorstickerip.db",
    FILE = "m.摩托车贴纸活动.xlsx",
    TABLE = "MotorDecalQuest",
    COMMAND = "select BinData from `MotorDecalQuest` where Ip=?",
    KEY_PREFIX = "MotorDecalQuestByIp",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorDecalQuestByIp.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configMotorDecalQuestByIp.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configMotorDecalQuestByIp.GetConfigList(";
exports.configMotorDecalQuestByIp = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            i = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (i) {
            if (t) {
                var e = KEY_PREFIX + `#${o})`;
                const a = ConfigCommon_1.ConfigCommon.GetConfig(e);
                if (a) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), a
            }
            if (i = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const a = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["Ip", o])) break;
                    var r = void 0;
                    if ([i, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Ip", o]), !i)
                        return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                            getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                            .Stop();
                    r = MotorDecalQuest_1.MotorDecalQuest.getRootAsMotorDecalQuest(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(r.buffer)));
                    a.push(r)
                }
                return t && (e = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, a, a.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), a
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorDecalQuestByIp.js.map
