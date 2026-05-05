#!/usr/bin/env ruby
# frozen_string_literal: true

require 'webrick'

ROOT = File.expand_path(__dir__)
PORT = Integer(ENV.fetch('PORT', '5500'))

MIME = WEBrick::HTTPUtils::DefaultMimeTypes.merge(
  'svg' => 'image/svg+xml'
)

server = WEBrick::HTTPServer.new(
  Port: PORT,
  BindAddress: '0.0.0.0',
  AccessLog: [],
  Logger: WEBrick::Log.new($stdout, WEBrick::Log::INFO)
)

trap('INT') { server.shutdown }
trap('TERM') { server.shutdown }

server.mount_proc('/') do |req, res|
  path = req.path == '/' ? '/index.html' : req.path
  clean = WEBrick::HTTPUtils.unescape(path).sub(%r{^/+}, '')
  full = File.expand_path(clean, ROOT)

  unless full.start_with?(ROOT) && File.file?(full)
    res.status = 404
    res['Content-Type'] = 'text/plain; charset=utf-8'
    res.body = 'Not Found'
    next
  end

  ext = File.extname(full).delete('.').downcase
  res.status = 200
  res['Content-Type'] = MIME.fetch(ext, 'application/octet-stream')
  # Keep it as a String body to avoid sendfile/IO.copy_stream restrictions.
  res.body = File.binread(full)
end

puts "Serving #{ROOT} on http://localhost:#{PORT}"
server.start
