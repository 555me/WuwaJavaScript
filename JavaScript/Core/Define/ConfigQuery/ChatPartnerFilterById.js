"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configChatPartnerFilterById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ChatPartnerFilter_1 = require("../Config/ChatPartnerFilter"),
    DB = "db_phonemsg.db",
    FILE = "s.手机系统.xlsx",
    TABLE = "ChatPartnerFilter",
    COMMAND = "select BinData from `ChatPartnerFilter` where Id=?",
    KEY_PREFIX = "ChatPartnerFilterById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configChatPartnerFilterById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configChatPartnerFilterById.GetConfig"),
    CONFIG_STAT_PREFIX = "configChatPartnerFilterById.GetConfig(";
exports.configChatPartnerFilterById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (t, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var o = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${t})`),
            e = (o?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (n) {
                var i = KEY_PREFIX + `#${t})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, t, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", t])) {
                i = void 0;
                if ([e, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", t]), e) {
                    const r = ChatPartnerFilter_1.ChatPartnerFilter.getRootAsChatPartnerFilter(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (e = KEY_PREFIX + `#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(e, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), o?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        o?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ChatPartnerFilterById.js.map
