"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configChatPartnerByPartnerIdAndImageId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ChatPartner_1 = require("../Config/ChatPartner"),
    DB = "db_phonemsg.db",
    FILE = "s.手机系统.xlsx",
    TABLE = "ChatPartner",
    COMMAND = "select BinData from `ChatPartner` where PartnerId=? And ImageId=?",
    KEY_PREFIX = "ChatPartnerByPartnerIdAndImageId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configChatPartnerByPartnerIdAndImageId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configChatPartnerByPartnerIdAndImageId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configChatPartnerByPartnerIdAndImageId.GetConfigList(";
exports.configChatPartnerByPartnerIdAndImageId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (n, t, o = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${n}#${t})`),
            a = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (a) {
            if (o) {
                var i = KEY_PREFIX + `#${n}#${t})`;
                const C = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (C) return e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), C
            }
            if (a = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, n, ...logPair) && ConfigCommon_1
                .ConfigCommon.BindInt(handleId, 2, t, ...logPair)) {
                const C = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["PartnerId", n], [
                            "ImageId", t
                        ])) break;
                    var r = void 0;
                    if ([a, r] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["PartnerId", n],
                            ["ImageId", t]), !a) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair),
                        e?.Stop(), getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon
                        .AllConfigStatementStat.Stop();
                    r = ChatPartner_1.ChatPartner.getRootAsChatPartner(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(r.buffer)));
                    C.push(r)
                }
                return o && (i = KEY_PREFIX + `#${n}#${t})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, C, C
                        .length)), ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(),
                    getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), C
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ChatPartnerByPartnerIdAndImageId.js.map
