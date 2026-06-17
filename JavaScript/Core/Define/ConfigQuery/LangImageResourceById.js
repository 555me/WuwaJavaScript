"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configLangImageResourceById = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    LangImageResource_1 = require("../Config/LangImageResource"),
    DB = "db_langimage.db",
    FILE = "d.多语言图片资源.xlsx",
    TABLE = "LangImageResource",
    COMMAND = "select BinData from `LangImageResource` where Id=?",
    KEY_PREFIX = "LangImageResourceById",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configLangImageResourceById.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configLangImageResourceById.GetConfig"),
    CONFIG_STAT_PREFIX = "configLangImageResourceById.GetConfig(";
exports.configLangImageResourceById = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, n = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var e = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            g = (e?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (g) {
            if (n) {
                var i = KEY_PREFIX + `#${o})`;
                const t = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (t) return e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), t
            }
            if (g = ConfigCommon_1.ConfigCommon.BindString(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["Id", o])) {
                i = void 0;
                if ([g, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["Id", o]), g) {
                    const t = LangImageResource_1.LangImageResource.getRootAsLangImageResource(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(i.buffer)));
                    return n && (g = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(g, t)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), e?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), t
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        e?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=LangImageResourceById.js.map
