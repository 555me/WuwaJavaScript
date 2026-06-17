"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configItemMotorPreviewByItemId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    ItemMotorPreview_1 = require("../Config/ItemMotorPreview"),
    DB = "db_motorgeneralpreview.db",
    FILE = "m.摩托车通用预览.xlsx",
    TABLE = "ItemMotorPreview",
    COMMAND = "select BinData from `ItemMotorPreview` where ItemId=?",
    KEY_PREFIX = "ItemMotorPreviewByItemId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configItemMotorPreviewByItemId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configItemMotorPreviewByItemId.GetConfig"),
    CONFIG_STAT_PREFIX = "configItemMotorPreviewByItemId.GetConfig(";
exports.configItemMotorPreviewByItemId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var t = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            n = (t?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (n) {
            if (e) {
                var i = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (r) return t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (n = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["ItemId", o])) {
                i = void 0;
                if ([n, i] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["ItemId", o]), n) {
                    const r = ItemMotorPreview_1.ItemMotorPreview.getRootAsItemMotorPreview(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(i.buffer)));
                    return e && (n = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(n, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), t?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        t?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=ItemMotorPreviewByItemId.js.map
