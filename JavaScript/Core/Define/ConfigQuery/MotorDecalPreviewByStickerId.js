"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configMotorDecalPreviewByStickerId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    MotorDecalPreview_1 = require("../Config/MotorDecalPreview"),
    DB = "db_motorstickerip.db",
    FILE = "m.摩托车贴纸活动.xlsx",
    TABLE = "MotorDecalPreview",
    COMMAND = "select BinData from `MotorDecalPreview` where StickerId=?",
    KEY_PREFIX = "MotorDecalPreviewByStickerId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configMotorDecalPreviewByStickerId.Init"),
    getConfigStat = Stats_1.Stat.CreateNoFlameGraph("configMotorDecalPreviewByStickerId.GetConfig"),
    CONFIG_STAT_PREFIX = "configMotorDecalPreviewByStickerId.GetConfig(";
exports.configMotorDecalPreviewByStickerId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfig: (o, e = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigStat?.Start();
        var i = Stats_1.Stat.CreateNoFlameGraph(CONFIG_STAT_PREFIX + `#${o})`),
            t = (i?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (t) {
            if (e) {
                var n = KEY_PREFIX + `#${o})`;
                const r = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (r) return i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), r
            }
            if (t = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair) && 0 < ConfigCommon_1
                .ConfigCommon.Step(handleId, !0, ...logPair, ["StickerId", o])) {
                n = void 0;
                if ([t, n] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, ["StickerId", o]),
                    t) {
                    const r = MotorDecalPreview_1.MotorDecalPreview.getRootAsMotorDecalPreview(new byte_buffer_1
                        .ByteBuffer(new Uint8Array(n.buffer)));
                    return e && (t = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(t, r)),
                        ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), i?.Stop(), getConfigStat
                        ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), r
                }
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        i?.Stop(), getConfigStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=MotorDecalPreviewByStickerId.js.map
