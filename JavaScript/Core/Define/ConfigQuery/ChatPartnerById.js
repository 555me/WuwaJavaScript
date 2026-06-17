"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configChatPartnerById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ChatPartner_1 = require("../Config/ChatPartner"),
    DB = "db_phonemsg.db",
    FILE = "s.手机系统.xlsx",
    TABLE = "ChatPartner",
    COMMAND = "select BinData from `ChatPartner` where Id = ?",
    KEY_PREFIX = "ChatPartnerById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configChatPartnerById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configChatPartnerById.GetConfig"),
    CONFIG_STAT_PREFIX = "configChatPartnerById.GetConfig(";
exports.configChatPartnerById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (n, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${n})`),
            e = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (o) {
                var i = KEY_PREFIX + `#${n})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", n])) {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", n]), e) {
                    const C = ChatPartner_1.ChatPartner.getRootAsChatPartner(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(i.buffer)));
                    return o && (e = KEY_PREFIX + `#${n})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, C)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ChatPartnerById.js.map
